import type {
  EligibilityLabel,
  SchemeResult,
  UserProfile,
} from '../src/types/scheme.ts';
import type { DeterministicCriteriaRule } from './schemeRegistry.ts';
import { OFFICIAL_SCHEME_REGISTRY } from './schemeRegistry.ts';

export function resolveEffectiveIncome(profile: Partial<UserProfile>): number | null {
  if (typeof profile.annualIncomeInr === 'number' && !Number.isNaN(profile.annualIncomeInr)) {
    return profile.annualIncomeInr;
  }
  switch (profile.annualIncomeRange) {
    case 'below_1l':
      return 90000;
    case '1l_2.5l':
      return 200000;
    case '2.5l_5l':
      return 400000;
    case '5l_8l':
      return 700000;
    case 'above_8l':
      return 900000;
    default:
      return null;
  }
}

export function resolveEffectiveAge(profile: Partial<UserProfile>): number | null {
  if (typeof profile.age === 'number' && !Number.isNaN(profile.age)) {
    return profile.age;
  }
  switch (profile.ageRange) {
    case 'under_18':
      return 16;
    case '18_25':
      return 21;
    case '26_40':
      return 33;
    case '41_59':
      return 50;
    case '60_plus':
      return 65;
    default:
      return null;
  }
}

export interface DeterministicAudit {
  forcedLabel: EligibilityLabel | null;
  matched: string[];
  unmet: string[];
  unknown: string[];
}

export function evaluateRuleDeterministically(
  rules: DeterministicCriteriaRule,
  profile: Partial<UserProfile>
): DeterministicAudit {
  const matched: string[] = [];
  const unmet: string[] = [];
  const unknown: string[] = [];

  const age = resolveEffectiveAge(profile);
  const income = resolveEffectiveIncome(profile);

  // 1. State / Residency check
  if (rules.states && rules.states.length > 0) {
    if (!profile.state) {
      unknown.push(`State of residence required (${rules.states.join(' / ')})`);
    } else {
      const normalizedState = profile.state.trim().toLowerCase();
      const matchesState = rules.states.some((s) => s.toLowerCase() === normalizedState);
      if (matchesState) {
        matched.push(`Resides in ${profile.state}`);
      } else {
        unmet.push(`Scheme is restricted to ${rules.states.join(', ')} residents (user state: ${profile.state})`);
      }
    }
  }

  // 2. Age check
  if (rules.minAge !== undefined || rules.maxAge !== undefined) {
    if (age === null) {
      unknown.push('Applicant age needs confirmation');
    } else {
      if (rules.minAge !== undefined && age < rules.minAge) {
        unmet.push(`Minimum age requirement is ${rules.minAge} years (applicant age: ${age})`);
      } else if (rules.maxAge !== undefined && age > rules.maxAge) {
        unmet.push(`Maximum age limit is ${rules.maxAge} years (applicant age: ${age})`);
      } else {
        matched.push(`Age (${age} years) falls within permitted range`);
      }
    }
  }

  // 3. Income ceiling check
  if (rules.maxIncomeInr !== undefined) {
    if (income === null) {
      unknown.push(`Annual household income must be verified against ₹${rules.maxIncomeInr.toLocaleString('en-IN')} ceiling`);
    } else if (income > rules.maxIncomeInr) {
      unmet.push(
        `Household income (~₹${income.toLocaleString('en-IN')}) exceeds the ₹${rules.maxIncomeInr.toLocaleString('en-IN')} limit`
      );
    } else {
      matched.push(
        `Household income (~₹${income.toLocaleString('en-IN')}) is within the ₹${rules.maxIncomeInr.toLocaleString('en-IN')} ceiling`
      );
    }
  }

  // 4. Gender check
  if (rules.genderRequired) {
    if (!profile.gender || profile.gender === 'prefer_not_to_say') {
      unknown.push(`Scheme applies specifically to ${rules.genderRequired} applicants`);
    } else if (profile.gender !== rules.genderRequired) {
      unmet.push(`Scheme is restricted to ${rules.genderRequired} applicants`);
    } else {
      matched.push(`Matches ${rules.genderRequired} applicant criterion`);
    }
  }

  // 5. Rural / Urban check
  if (rules.residenceRequired) {
    if (!profile.residenceType) {
      unknown.push(`Requires ${rules.residenceRequired} residence confirmation`);
    } else if (profile.residenceType !== rules.residenceRequired) {
      unmet.push(`Restricted to ${rules.residenceRequired} areas (profile indicates ${profile.residenceType})`);
    } else {
      matched.push(`Resides in a ${rules.residenceRequired} area`);
    }
  }

  // 6. Student check
  if (rules.requiresStudent) {
    const isStudent = profile.occupation === 'student' || Boolean(profile.currentCourse);
    if (!profile.occupation && !profile.currentCourse) {
      unknown.push('Current student enrollment status needs confirmation');
    } else if (!isStudent) {
      unmet.push('Scheme is meant for currently enrolled students');
    } else {
      matched.push(
        profile.currentCourse
          ? `Enrolled as a student (${profile.currentCourse})`
          : 'Currently a student'
      );
    }
  }

  // 7. Social category check
  if (rules.categoriesAny && rules.categoriesAny.length > 0) {
    if (!profile.socialCategory || profile.socialCategory === 'prefer_not_to_say') {
      unknown.push(`Applicable to ${rules.categoriesAny.join('/')} category (certificate required)`);
    } else if (!rules.categoriesAny.includes(profile.socialCategory)) {
      unmet.push(
        `Restricted to ${rules.categoriesAny.join('/')} categories (selected: ${profile.socialCategory})`
      );
    } else {
      matched.push(`Social category (${profile.socialCategory}) matches scheme scope`);
    }
  }

  // 8. Agricultural land check
  if (rules.requiresAgriculturalLand) {
    if (!profile.ownsAgriculturalLand || profile.ownsAgriculturalLand === 'unknown') {
      unknown.push('Agricultural landholding ownership (RoR / Porcha) needs confirmation');
    } else if (profile.ownsAgriculturalLand === 'no') {
      unmet.push('Requires cultivable agricultural landholding or recorded sharecropper status');
    } else {
      matched.push('Owns/cultivates agricultural land');
    }
  }

  // 9. Academic percentage check
  if (rules.minAcademicPercentage !== undefined) {
    if (
      typeof profile.previousAcademicPercentage !== 'number' ||
      Number.isNaN(profile.previousAcademicPercentage)
    ) {
      unknown.push(
        `Minimum ${rules.minAcademicPercentage}% marks in the last qualifying exam needs confirmation`
      );
    } else if (profile.previousAcademicPercentage < rules.minAcademicPercentage) {
      unmet.push(
        `Previous marks (${profile.previousAcademicPercentage}%) are below the ${rules.minAcademicPercentage}% threshold`
      );
    } else {
      matched.push(
        `Previous marks (${profile.previousAcademicPercentage}%) meet the ${rules.minAcademicPercentage}% threshold`
      );
    }
  }

  // 10. Occupation check
  if (rules.occupationsAny && rules.occupationsAny.length > 0) {
    if (!profile.occupation) {
      unknown.push(`Occupation eligibility (${rules.occupationsAny.join('/')}) needs confirmation`);
    } else if (rules.occupationsAny.includes(profile.occupation)) {
      matched.push(`Occupation (${profile.occupation.replace('_', ' ')}) matches target group`);
    } else {
      unmet.push(`Target occupation is ${rules.occupationsAny.join('/')}`);
    }
  }

  let forcedLabel: EligibilityLabel | null = null;
  if (unmet.length > 0) {
    forcedLabel = 'NOT_MATCHING';
  } else if (matched.length === 0 && unknown.length > 0) {
    forcedLabel = 'NOT_ENOUGH_INFORMATION';
  } else if (unknown.length > 0) {
    forcedLabel = 'POSSIBLY_ELIGIBLE';
  }

  return { forcedLabel, matched, unmet, unknown };
}

/**
 * Enforces deterministic constraints over LLM-produced scheme evaluations.
 * The LLM can never mark a scheme LIKELY_ELIGIBLE when a deterministic mandatory rule fails
 * or when required conditions remain unknown.
 */
export function enforceDeterministicConstraints(
  scheme: SchemeResult,
  profile: Partial<UserProfile>
): SchemeResult {
  const normalizedName = (scheme.official_name_en || scheme.scheme_name).toLowerCase();

  const matchingRegistryRecord = OFFICIAL_SCHEME_REGISTRY.find((rec) => {
    const recName = rec.official_name_en.toLowerCase();
    return (
      normalizedName.includes(recName) ||
      recName.includes(normalizedName) ||
      (rec.id === 'wb-svmcm' && normalizedName.includes('vivekananda')) ||
      (rec.id === 'wb-oasis' && normalizedName.includes('oasis')) ||
      (rec.id === 'wb-student-credit-card' && normalizedName.includes('student credit card')) ||
      (rec.id === 'wb-kanyashree' && normalizedName.includes('kanyashree')) ||
      (rec.id === 'wb-lakshmir-bhandar' && normalizedName.includes('lakshmir bhandar')) ||
      (rec.id === 'central-pm-kisan' && normalizedName.includes('pm-kisan')) ||
      (rec.id === 'wb-krishak-bandhu' && normalizedName.includes('krishak bandhu')) ||
      (rec.id === 'wb-swasthya-sathi' && normalizedName.includes('swasthya sathi')) ||
      (rec.id === 'central-pmjay' && (normalizedName.includes('pm-jay') || normalizedName.includes('ayushman'))) ||
      (rec.id === 'central-pmay-g' && normalizedName.includes('awas yojana') && normalizedName.includes('gramin')) ||
      (rec.id === 'central-mgnrega' && normalizedName.includes('mgnrega'))
    );
  });

  if (!matchingRegistryRecord) {
    // Even for dynamic grounded schemes not in registry, prevent LIKELY_ELIGIBLE if unknown_criteria exist or unmet_criteria exist
    if (scheme.unmet_criteria.length > 0) {
      return { ...scheme, eligibility_label: 'NOT_MATCHING' };
    }
    if (scheme.unknown_criteria.length > 0 && scheme.eligibility_label === 'LIKELY_ELIGIBLE') {
      return { ...scheme, eligibility_label: 'POSSIBLY_ELIGIBLE' };
    }
    if (scheme.matched_criteria.length === 0 && scheme.unknown_criteria.length > 0) {
      return { ...scheme, eligibility_label: 'NOT_ENOUGH_INFORMATION' };
    }
    return scheme;
  }

  const audit = evaluateRuleDeterministically(matchingRegistryRecord.rules, profile);

  // Merge deterministic findings without duplicating existing LLM statements
  const mergedUnmet = Array.from(new Set([...audit.unmet, ...scheme.unmet_criteria]));
  const mergedUnknown = Array.from(new Set([...audit.unknown, ...scheme.unknown_criteria]));
  const mergedMatched = Array.from(new Set([...audit.matched, ...scheme.matched_criteria]));

  let finalLabel = scheme.eligibility_label;
  if (mergedUnmet.length > 0) {
    finalLabel = 'NOT_MATCHING';
  } else if (audit.forcedLabel === 'NOT_ENOUGH_INFORMATION') {
    finalLabel = 'NOT_ENOUGH_INFORMATION';
  } else if (mergedUnknown.length > 0 && finalLabel === 'LIKELY_ELIGIBLE') {
    finalLabel = 'POSSIBLY_ELIGIBLE';
  }

  // Ensure verified official source URL fallback from registry if LLM omitted or returned invalid URL
  const verifiedSourceUrl = scheme.source_url || matchingRegistryRecord.source_url;

  return {
    ...scheme,
    eligibility_label: finalLabel,
    matched_criteria: mergedMatched,
    unmet_criteria: mergedUnmet,
    unknown_criteria: mergedUnknown,
    source_url: verifiedSourceUrl,
    source_authority: scheme.source_authority || matchingRegistryRecord.source_authority,
  };
}
