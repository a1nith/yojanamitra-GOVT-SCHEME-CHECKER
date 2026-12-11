export type Language = 'en' | 'hi' | 'bn';

export type EligibilityLabel =
  | 'LIKELY_ELIGIBLE'
  | 'POSSIBLY_ELIGIBLE'
  | 'NOT_ENOUGH_INFORMATION'
  | 'NOT_MATCHING';

export type ApplicationStatus = 'OPEN' | 'CLOSED' | 'UPCOMING' | 'NOT_VERIFIED';

export type ConfidenceLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export type DocumentChecklistStatus = 'not_obtained' | 'obtained' | 'needs_updating';

export type SchemeCategory =
  | 'Education and scholarships'
  | 'Employment and skill development'
  | 'Agriculture and farming'
  | 'Women empowerment'
  | 'Healthcare'
  | 'Housing and sanitation'
  | 'Financial assistance'
  | 'Pension and senior citizen benefits'
  | 'Disability assistance'
  | 'Entrepreneurship and business'
  | 'Social welfare'
  | 'Rural development';

export const SCHEME_CATEGORIES: SchemeCategory[] = [
  'Education and scholarships',
  'Employment and skill development',
  'Agriculture and farming',
  'Women empowerment',
  'Healthcare',
  'Housing and sanitation',
  'Financial assistance',
  'Pension and senior citizen benefits',
  'Disability assistance',
  'Entrepreneurship and business',
  'Social welfare',
  'Rural development',
];

export type OccupationType =
  | 'student'
  | 'unemployed'
  | 'salaried'
  | 'self_employed'
  | 'farmer'
  | 'daily_wage'
  | 'homemaker'
  | 'business_owner'
  | 'senior_citizen'
  | '';

export type IncomeRange =
  | 'below_1l'
  | '1l_2.5l'
  | '2.5l_5l'
  | '5l_8l'
  | 'above_8l'
  | '';

export type SocialCategory =
  | 'General'
  | 'SC'
  | 'ST'
  | 'OBC'
  | 'EWS'
  | 'Minority'
  | 'prefer_not_to_say'
  | '';

export interface UserProfile {
  age: number | null;
  ageRange: string;
  gender: 'male' | 'female' | 'other' | 'prefer_not_to_say' | '';
  maritalStatus: 'single' | 'married' | 'widowed' | 'divorced' | 'prefer_not_to_say' | '';
  familySize: number | null;
  dependents: number | null;
  state: string;
  district: string;
  residenceType: 'rural' | 'urban' | '';
  pinCode: string;
  annualIncomeRange: IncomeRange;
  annualIncomeInr: number | null;
  bplStatus: 'yes' | 'no' | 'unknown' | '';
  rationCard: 'yes' | 'no' | 'unknown' | '';
  socialCategory: SocialCategory;
  highestQualification: string;
  currentCourse: string;
  yearOfStudy: string;
  institutionType: 'government' | 'government_aided' | 'private' | 'unknown' | '';
  previousAcademicPercentage: number | null;
  occupation: OccupationType;
  ownsAgriculturalLand: 'yes' | 'no' | 'unknown' | '';
  disabilityStatus: 'yes' | 'no' | 'prefer_not_to_say' | '';
  housingSituation: 'homeless_kutcha' | 'rented' | 'owned_pucca' | 'unknown' | '';
  assistanceNeed: string;
  freeTextQuery: string;
}

export const EMPTY_PROFILE: UserProfile = {
  age: null,
  ageRange: '',
  gender: '',
  maritalStatus: '',
  familySize: null,
  dependents: null,
  state: '',
  district: '',
  residenceType: '',
  pinCode: '',
  annualIncomeRange: '',
  annualIncomeInr: null,
  bplStatus: '',
  rationCard: '',
  socialCategory: '',
  highestQualification: '',
  currentCourse: '',
  yearOfStudy: '',
  institutionType: '',
  previousAcademicPercentage: null,
  occupation: '',
  ownsAgriculturalLand: '',
  disabilityStatus: '',
  housingSituation: '',
  assistanceNeed: '',
  freeTextQuery: '',
};

export interface DocumentRequirement {
  name: string;
  requirement_type: 'mandatory' | 'conditional' | 'optional';
  category_specific?: string | null;
  renewal_note?: string | null;
  explanation: string;
  issuing_authority: string;
  where_to_obtain: string;
  official_service_url: string | null;
}

export interface ApplicationStep {
  step: string;
  source_type: 'official' | 'general_guidance';
}

export interface SchemeSourceReference {
  title: string;
  url: string;
  authority: string;
  is_official_gov_domain: boolean;
  retrieved_at?: string | null;
  supports_claim?: string;
}

export interface SchemeResult {
  id: string;
  scheme_name: string;
  official_name_en: string;
  level: 'Central' | 'State' | 'District';
  state?: string | null;
  authority: string;
  category: string;
  short_description: string;
  eligibility_label: EligibilityLabel;
  matched_criteria: string[];
  unmet_criteria: string[];
  unknown_criteria: string[];
  exclusions: string[];
  benefit_summary: string;
  financial_assistance_verified: string | null;
  documents_required: DocumentRequirement[];
  application_mode: 'Online' | 'Offline' | 'Online & Offline' | 'Not Verified';
  application_steps: ApplicationStep[];
  application_status: ApplicationStatus;
  source_url: string | null;
  source_title: string;
  source_authority: string;
  source_evidence_summary: string;
  additional_sources: SchemeSourceReference[];
  conflicting_info?: { summary: string; sources: string[] } | null;
  overlap_restrictions?: string | null;
  helpdesk_info?: string | null;
  last_verified: string | null;
  grounding_verified: boolean;
  confidence: ConfidenceLevel;
}

export interface DiscoveryResponse {
  language: Language;
  profile_summary: string;
  extracted_profile: Partial<UserProfile>;
  questions_to_confirm: string[];
  results: SchemeResult[];
  grounding_available: boolean;
  grounding_sources: SchemeSourceReference[];
  retrieval_timestamp: string;
  disclaimer: string;
  error_notice?: string | null;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: SchemeSourceReference[];
  grounding_available?: boolean;
}
