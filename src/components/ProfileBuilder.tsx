import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Lock,
  Mic,
  MicOff,
  Search,
} from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { IncomeRange, Language, OccupationType, SocialCategory, UserProfile } from '../types/scheme';
import {
  INDIAN_STATES,
  WEST_BENGAL_DISTRICTS,
  containsSensitiveIdentifier,
} from '../utils/clientValidation';

interface ProfileBuilderProps {
  t: TranslationDictionary;
  language: Language;
  profile: UserProfile;
  onChangeProfile: (updated: UserProfile) => void;
  onSubmit: (profile: UserProfile, query: string) => void;
  isLoading: boolean;
}

export const ProfileBuilder: React.FC<ProfileBuilderProps> = ({
  t,
  language,
  profile,
  onChangeProfile,
  onSubmit,
  isLoading,
}) => {
  const [mode, setMode] = useState<'describe' | 'guided'>('guided');
  const [step, setStep] = useState<number>(0);
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  const updateField = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    onChangeProfile({ ...profile, [key]: value });
  };

  const sensitiveInputDetected = containsSensitiveIdentifier(profile.freeTextQuery);

  const handleToggleVoice = () => {
    setVoiceError(null);
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceError(t.profile.voiceUnsupported);
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : language === 'bn' ? 'bn-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        const nextText = profile.freeTextQuery
          ? `${profile.freeTextQuery.trim()} ${transcript}`
          : transcript;
        updateField('freeTextQuery', nextText);
      }
    };
    recognition.onerror = () => {
      setIsListening(false);
      setVoiceError(t.profile.voiceUnsupported);
    };
    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const validateAndSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setValidationError(null);

    if (profile.age !== null && (profile.age < 0 || profile.age > 120)) {
      setValidationError('Please enter a valid age between 0 and 120.');
      return;
    }
    if (
      profile.previousAcademicPercentage !== null &&
      (profile.previousAcademicPercentage < 0 || profile.previousAcademicPercentage > 100)
    ) {
      setValidationError('Please enter marks percentage between 0 and 100.');
      return;
    }

    onSubmit(profile, profile.freeTextQuery);
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#172033] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 min-h-[44px]';
  const labelClass = 'block text-sm font-medium text-[#1E293B] mb-1.5';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#142D4E] tracking-tight">
          {t.profile.title}
        </h1>
        <p className="text-sm sm:text-base text-[#475569]">{t.profile.subtitle}</p>
      </div>

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Discovery input mode"
        className="inline-flex p-1 bg-[#E2E8F0]/70 rounded-lg border border-[#CBD5E1]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'describe'}
          onClick={() => setMode('describe')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
            mode === 'describe'
              ? 'bg-white text-[#142D4E] shadow-xs'
              : 'text-[#475569] hover:text-[#142D4E]'
          }`}
        >
          {t.profile.modeDescribe}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'guided'}
          onClick={() => setMode('guided')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
            mode === 'guided'
              ? 'bg-white text-[#142D4E] shadow-xs'
              : 'text-[#475569] hover:text-[#142D4E]'
          }`}
        >
          {t.profile.modeGuided}
        </button>
      </div>

      {/* Privacy reminder */}
      <div className="flex items-start gap-2.5 p-3.5 bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg text-sm text-[#1E3A8A]">
        <Lock className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
        <span>{t.profile.privacyNotice}</span>
      </div>

      {mode === 'describe' ? (
        <form
          onSubmit={validateAndSubmit}
          className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-5"
        >
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <label htmlFor="profile-free-text" className="text-sm font-semibold text-[#142D4E]">
                {t.profile.modeDescribe}
              </label>
              <button
                type="button"
                onClick={handleToggleVoice}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isListening
                    ? 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]'
                    : 'bg-[#F8FAFC] text-[#334155] border-[#CBD5E1] hover:bg-[#F1F5F9]'
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.profile.voiceStop}</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.profile.voiceStart}</span>
                  </>
                )}
              </button>
            </div>
            <textarea
              id="profile-free-text"
              rows={5}
              value={profile.freeTextQuery}
              onChange={(e) => updateField('freeTextQuery', e.target.value)}
              placeholder={t.landing.searchPlaceholder}
              className="w-full p-3.5 text-base border border-[#CBD5E1] rounded-lg text-[#172033] placeholder-[#64748B] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15"
            />
            {voiceError && <p className="mt-1.5 text-xs text-[#B91C1C]">{voiceError}</p>}
            {sensitiveInputDetected && (
              <div
                role="alert"
                className="mt-2 flex items-start gap-2 p-2.5 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-xs text-[#92400E]"
              >
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.profile.privacyNotice}</span>
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors cursor-pointer min-h-[44px]"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>{t.profile.submitFind}</span>
            </button>
          </div>
        </form>
      ) : (
        <form
          onSubmit={validateAndSubmit}
          className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-6"
        >
          {/* Step Progress Indicator */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {t.profile.stepLabels.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setStep(idx)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium text-left border transition-colors cursor-pointer ${
                    step === idx
                      ? 'bg-[#EFF6FF] border-[#2563EB] text-[#142D4E]'
                      : idx < step
                        ? 'bg-[#F8FAFC] border-[#CBD5E1] text-[#15803D]'
                        : 'bg-white border-[#E2E8F0] text-[#64748B]'
                  }`}
                >
                  <span className="tabular-nums font-semibold mr-1">0{idx + 1}.</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div className="h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2563EB] transition-all duration-200"
                style={{ width: `${((step + 1) / 4) * 100}%` }}
              />
            </div>
          </div>

          {validationError && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#B91C1C]"
            >
              {validationError}
            </div>
          )}

          {/* Step 0: Personal & Location */}
          {step === 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="field-age" className={labelClass}>
                  {t.profile.fields.age}
                </label>
                <input
                  id="field-age"
                  type="number"
                  min={0}
                  max={120}
                  value={profile.age ?? ''}
                  onChange={(e) =>
                    updateField('age', e.target.value === '' ? null : Number(e.target.value))
                  }
                  placeholder="e.g. 19"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="field-age-range" className={labelClass}>
                  {t.profile.fields.ageRange}
                </label>
                <select
                  id="field-age-range"
                  value={profile.ageRange}
                  onChange={(e) => updateField('ageRange', e.target.value)}
                  className={inputClass}
                >
                  <option value="">{t.profile.options.selectOptional}</option>
                  <option value="under_18">Under 18</option>
                  <option value="18_25">18 – 25</option>
                  <option value="26_40">26 – 40</option>
                  <option value="41_59">41 – 59</option>
                  <option value="60_plus">60+</option>
                </select>
              </div>

              <div>
                <label htmlFor="field-gender" className={labelClass}>
                  {t.profile.fields.gender}
                </label>
                <select
                  id="field-gender"
                  value={profile.gender}
                  onChange={(e) => updateField('gender', e.target.value as any)}
                  className={inputClass}
                >
                  <option value="">{t.profile.options.selectOptional}</option>
                  <option value="female">{t.profile.options.female}</option>
                  <option value="male">{t.profile.options.male}</option>
                  <option value="other">{t.profile.options.other}</option>
                  <option value="prefer_not_to_say">{t.profile.options.preferNotToSay}</option>
                </select>
              </div>

              <div>
                <label htmlFor="field-marital" className={labelClass}>
                  {t.profile.fields.maritalStatus}
                </label>
                <select
                  id="field-marital"
                  value={profile.maritalStatus}
                  onChange={(e) => updateField('maritalStatus', e.target.value as any)}
                  className={inputClass}
                >
                  <option value="">{t.profile.options.selectOptional}</option>
                  <option value="single">Single / Unmarried</option>
                  <option value="married">Married</option>
                  <option value="widowed">Widowed</option>
                  <option value="divorced">Divorced / Separated</option>
                  <option value="prefer_not_to_say">{t.profile.options.preferNotToSay}</option>
                </select>
              </div>

              <div>
                <label htmlFor="field-state" className={labelClass}>
                  {t.profile.fields.state}
                </label>
                <select
                  id="field-state"
                  value={profile.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  className={inputClass}
                >
                  <option value="">{t.profile.options.selectOptional}</option>
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="field-district" className={labelClass}>
                  {t.profile.fields.district}
                </label>
                {profile.state === 'West Bengal' ? (
                  <select
                    id="field-district"
                    value={profile.district}
                    onChange={(e) => updateField('district', e.target.value)}
                    className={inputClass}
                  >
                    <option value="">{t.profile.options.selectOptional}</option>
                    {WEST_BENGAL_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id="field-district"
                    type="text"
                    value={profile.district}
                    onChange={(e) => updateField('district', e.target.value)}
                    placeholder="District name (optional)"
                    className={inputClass}
                  />
                )}
              </div>

              <div>
                <label htmlFor="field-residence" className={labelClass}>
                  {t.profile.fields.residenceType}
                </label>
                <select
                  id="field-residence"
                  value={profile.residenceType}
                  onChange={(e) => updateField('residenceType', e.target.value as any)}
                  className={inputClass}
                >
                  <option value="">{t.profile.options.selectOptional}</option>
                  <option value="rural">{t.profile.options.rural}</option>
                  <option value="urban">{t.profile.options.urban}</option>
                </select>
              </div>

              <div>
                <label htmlFor="field-family-size" className={labelClass}>
                  {t.profile.fields.familySize}
                </label>
                <input
                  id="field-family-size"
                  type="number"
                  min={1}
                  max={30}
                  value={profile.familySize ?? ''}
                  onChange={(e) =>
                    updateField('familySize', e.target.value === '' ? null : Number(e.target.value))
                  }
                  placeholder="Optional"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* Step 1: Financial & Social Category */}
          {step === 1 && (
            <div className="space-y-5">
              <p className="text-xs text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-3">
                {t.profile.sensitiveWhy}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="field-income-range" className={labelClass}>
                    {t.profile.fields.annualIncomeRange}
                  </label>
                  <select
                    id="field-income-range"
                    value={profile.annualIncomeRange}
                    onChange={(e) => updateField('annualIncomeRange', e.target.value as IncomeRange)}
                    className={inputClass}
                  >
                    <option value="">{t.profile.options.selectOptional}</option>
                    <option value="below_1l">Below ₹1,00,000</option>
                    <option value="1l_2.5l">₹1,00,000 – ₹2,50,000</option>
                    <option value="2.5l_5l">₹2,50,001 – ₹5,00,000</option>
                    <option value="5l_8l">₹5,00,001 – ₹8,00,000</option>
                    <option value="above_8l">Above ₹8,00,000</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="field-income-exact" className={labelClass}>
                    {t.profile.fields.annualIncomeExact}
                  </label>
                  <input
                    id="field-income-exact"
                    type="number"
                    min={0}
                    step={5000}
                    value={profile.annualIncomeInr ?? ''}
                    onChange={(e) =>
                      updateField(
                        'annualIncomeInr',
                        e.target.value === '' ? null : Number(e.target.value)
                      )
                    }
                    placeholder="e.g. 200000"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="field-category" className={labelClass}>
                    {t.profile.fields.socialCategory}
                  </label>
                  <select
                    id="field-category"
                    value={profile.socialCategory}
                    onChange={(e) => updateField('socialCategory', e.target.value as SocialCategory)}
                    className={inputClass}
                  >
                    <option value="">{t.profile.options.selectOptional}</option>
                    <option value="General">General</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                    <option value="OBC">OBC</option>
                    <option value="EWS">EWS</option>
                    <option value="Minority">Minority</option>
                    <option value="prefer_not_to_say">{t.profile.options.preferNotToSay}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="field-bpl" className={labelClass}>
                    {t.profile.fields.bplStatus}
                  </label>
                  <select
                    id="field-bpl"
                    value={profile.bplStatus}
                    onChange={(e) => updateField('bplStatus', e.target.value as any)}
                    className={inputClass}
                  >
                    <option value="">{t.profile.options.selectOptional}</option>
                    <option value="yes">{t.profile.options.yes}</option>
                    <option value="no">{t.profile.options.no}</option>
                    <option value="unknown">{t.profile.options.unknown}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="field-ration" className={labelClass}>
                    {t.profile.fields.rationCard}
                  </label>
                  <select
                    id="field-ration"
                    value={profile.rationCard}
                    onChange={(e) => updateField('rationCard', e.target.value as any)}
                    className={inputClass}
                  >
                    <option value="">{t.profile.options.selectOptional}</option>
                    <option value="yes">{t.profile.options.yes}</option>
                    <option value="no">{t.profile.options.no}</option>
                    <option value="unknown">{t.profile.options.unknown}</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Education & Work */}
          {step === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="field-occupation" className={labelClass}>
                  {t.profile.fields.occupation}
                </label>
                <select
                  id="field-occupation"
                  value={profile.occupation}
                  onChange={(e) => updateField('occupation', e.target.value as OccupationType)}
                  className={inputClass}
                >
                  <option value="">{t.profile.options.selectOptional}</option>
                  <option value="student">Student</option>
                  <option value="farmer">Farmer / Agricultural Worker</option>
                  <option value="unemployed">Unemployed / Job Seeker</option>
                  <option value="daily_wage">Daily-Wage / Unorganised Worker</option>
                  <option value="homemaker">Homemaker</option>
                  <option value="self_employed">Self-Employed</option>
                  <option value="business_owner">Small-Business Owner / MSME</option>
                  <option value="salaried">Salaried Employee</option>
                  <option value="senior_citizen">Senior Citizen</option>
                </select>
              </div>

              <div>
                <label htmlFor="field-highest-qual" className={labelClass}>
                  {t.profile.fields.highestQualification}
                </label>
                <input
                  id="field-highest-qual"
                  type="text"
                  value={profile.highestQualification}
                  onChange={(e) => updateField('highestQualification', e.target.value)}
                  placeholder="e.g. Class XII, Graduate"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="field-current-course" className={labelClass}>
                  {t.profile.fields.currentCourse}
                </label>
                <input
                  id="field-current-course"
                  type="text"
                  value={profile.currentCourse}
                  onChange={(e) => updateField('currentCourse', e.target.value)}
                  placeholder="e.g. B.Tech, B.A., Class XI"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="field-year-study" className={labelClass}>
                  {t.profile.fields.yearOfStudy}
                </label>
                <input
                  id="field-year-study"
                  type="text"
                  value={profile.yearOfStudy}
                  onChange={(e) => updateField('yearOfStudy', e.target.value)}
                  placeholder="e.g. 1st Year"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="field-institution-type" className={labelClass}>
                  {t.profile.fields.institutionType}
                </label>
                <select
                  id="field-institution-type"
                  value={profile.institutionType}
                  onChange={(e) => updateField('institutionType', e.target.value as any)}
                  className={inputClass}
                >
                  <option value="">{t.profile.options.selectOptional}</option>
                  <option value="government">Government Institution</option>
                  <option value="government_aided">Government-Aided Institution</option>
                  <option value="private">Private Recognized Institution</option>
                  <option value="unknown">{t.profile.options.unknown}</option>
                </select>
              </div>

              <div>
                <label htmlFor="field-prev-pct" className={labelClass}>
                  {t.profile.fields.previousPercentage}
                </label>
                <input
                  id="field-prev-pct"
                  type="number"
                  min={0}
                  max={100}
                  step={0.1}
                  value={profile.previousAcademicPercentage ?? ''}
                  onChange={(e) =>
                    updateField(
                      'previousAcademicPercentage',
                      e.target.value === '' ? null : Number(e.target.value)
                    )
                  }
                  placeholder="Optional (e.g. 78)"
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {/* Step 3: Specific Circumstances & Notes */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="field-agri-land" className={labelClass}>
                    {t.profile.fields.ownsAgriLand}
                  </label>
                  <select
                    id="field-agri-land"
                    value={profile.ownsAgriculturalLand}
                    onChange={(e) => updateField('ownsAgriculturalLand', e.target.value as any)}
                    className={inputClass}
                  >
                    <option value="">{t.profile.options.selectOptional}</option>
                    <option value="yes">{t.profile.options.yes}</option>
                    <option value="no">{t.profile.options.no}</option>
                    <option value="unknown">{t.profile.options.unknown}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="field-disability" className={labelClass}>
                    {t.profile.fields.disabilityStatus}
                  </label>
                  <select
                    id="field-disability"
                    value={profile.disabilityStatus}
                    onChange={(e) => updateField('disabilityStatus', e.target.value as any)}
                    className={inputClass}
                  >
                    <option value="">{t.profile.options.selectOptional}</option>
                    <option value="yes">{t.profile.options.yes}</option>
                    <option value="no">{t.profile.options.no}</option>
                    <option value="prefer_not_to_say">{t.profile.options.preferNotToSay}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="field-housing" className={labelClass}>
                    {t.profile.fields.housingSituation}
                  </label>
                  <select
                    id="field-housing"
                    value={profile.housingSituation}
                    onChange={(e) => updateField('housingSituation', e.target.value as any)}
                    className={inputClass}
                  >
                    <option value="">{t.profile.options.selectOptional}</option>
                    <option value="homeless_kutcha">Houseless / Kutcha House</option>
                    <option value="rented">Rented Accommodation</option>
                    <option value="owned_pucca">Owned Pucca House</option>
                    <option value="unknown">{t.profile.options.unknown}</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="field-need" className={labelClass}>
                    {t.profile.fields.assistanceNeed}
                  </label>
                  <input
                    id="field-need"
                    type="text"
                    value={profile.assistanceNeed}
                    onChange={(e) => updateField('assistanceNeed', e.target.value)}
                    placeholder="e.g. Scholarship, healthcare, crop aid, housing"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="field-extra-notes" className={labelClass}>
                  {t.profile.modeDescribe} (Optional)
                </label>
                <textarea
                  id="field-extra-notes"
                  rows={3}
                  value={profile.freeTextQuery}
                  onChange={(e) => updateField('freeTextQuery', e.target.value)}
                  placeholder={t.landing.searchPlaceholder}
                  className="w-full p-3 text-sm border border-[#CBD5E1] rounded-lg text-[#172033] focus:outline-none focus:border-[#2563EB]"
                />
              </div>
            </div>
          )}

          {/* Form Navigation Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0]">
            <div className="flex items-center gap-2">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#334155] bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg cursor-pointer min-h-[44px]"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>{t.profile.previous}</span>
                </button>
              )}
              {step < 3 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(3, s + 1))}
                  className="px-3 py-2 text-sm font-medium text-[#64748B] hover:text-[#142D4E] cursor-pointer min-h-[44px]"
                >
                  {t.profile.skipStep}
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(3, s + 1))}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#142D4E] hover:bg-[#1E3F6B] rounded-lg cursor-pointer min-h-[44px]"
                >
                  <span>{t.profile.next}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg cursor-pointer min-h-[44px]"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>{t.profile.submitFind}</span>
                </button>
              )}
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
