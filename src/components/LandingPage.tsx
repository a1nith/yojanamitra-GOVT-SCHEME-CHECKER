import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  HeartPulse,
  Home,
  Lock,
  Search,
  ShieldCheck,
  Sprout,
  Users,
  Wallet,
} from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { SCHEME_CATEGORIES, SchemeCategory } from '../types/scheme';
import { containsSensitiveIdentifier } from '../utils/clientValidation';

interface LandingPageProps {
  t: TranslationDictionary;
  onNaturalQuerySubmit: (query: string, focusCategory?: SchemeCategory) => void;
  onStartProfileBuilder: () => void;
  onRunDemo: () => void;
  isLoading: boolean;
}

const CATEGORY_ICON_MAP: Record<SchemeCategory, React.ReactNode> = {
  'Education and scholarships': <BookOpen className="w-4 h-4 text-[#2563EB]" />,
  'Employment and skill development': <Briefcase className="w-4 h-4 text-[#2563EB]" />,
  'Agriculture and farming': <Sprout className="w-4 h-4 text-[#2563EB]" />,
  'Women empowerment': <Users className="w-4 h-4 text-[#2563EB]" />,
  Healthcare: <HeartPulse className="w-4 h-4 text-[#2563EB]" />,
  'Housing and sanitation': <Home className="w-4 h-4 text-[#2563EB]" />,
  'Financial assistance': <Wallet className="w-4 h-4 text-[#2563EB]" />,
  'Pension and senior citizen benefits': <Users className="w-4 h-4 text-[#2563EB]" />,
  'Disability assistance': <ShieldCheck className="w-4 h-4 text-[#2563EB]" />,
  'Entrepreneurship and business': <Building2 className="w-4 h-4 text-[#2563EB]" />,
  'Social welfare': <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />,
  'Rural development': <Sprout className="w-4 h-4 text-[#2563EB]" />,
};

export const LandingPage: React.FC<LandingPageProps> = ({
  t,
  onNaturalQuerySubmit,
  onStartProfileBuilder,
  onRunDemo,
  isLoading,
}) => {
  const [queryText, setQueryText] = useState('');
  const [privacyWarning, setPrivacyWarning] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryText.trim()) {
      onStartProfileBuilder();
      return;
    }
    onNaturalQuerySubmit(queryText.trim());
  };

  const handleQueryChange = (val: string) => {
    setQueryText(val);
    setPrivacyWarning(containsSensitiveIdentifier(val));
  };

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero Section */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <p className="text-sm font-medium text-[#475569]">
                {t.landing.regionalContext}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#142D4E] leading-[1.15] text-balance">
                {t.landing.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-3xl">
                {t.landing.heroSubheadline}
              </p>

              {/* Prominent Natural-Language Search Box */}
              <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                <label htmlFor="landing-situation-input" className="sr-only">
                  {t.landing.searchPlaceholder}
                </label>
                <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl p-2 focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/20 transition-all">
                  <textarea
                    id="landing-situation-input"
                    rows={3}
                    value={queryText}
                    onChange={(e) => handleQueryChange(e.target.value)}
                    placeholder={t.landing.searchPlaceholder}
                    className="w-full bg-transparent px-3 py-2 text-base text-[#172033] placeholder-[#64748B] focus:outline-none resize-none"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 px-2 pt-2 border-t border-[#E2E8F0]">
                    <span className="text-xs text-[#64748B] flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#475569]" aria-hidden="true" />
                      {t.profile.privacyNotice}
                    </span>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                    >
                      <Search className="w-4 h-4" aria-hidden="true" />
                      <span>{t.landing.searchButton}</span>
                    </button>
                  </div>
                </div>

                {privacyWarning && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-sm text-[#92400E]"
                  >
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t.profile.privacyNotice}</span>
                  </div>
                )}
              </form>

              {/* Secondary Entry Points: Guided Form + One-Click Demo */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={onStartProfileBuilder}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#142D4E] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] hover:bg-[#F8FAFC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  <span>{t.landing.buildProfileButton}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onRunDemo}
                  disabled={isLoading}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  <span>{t.landing.tryDemoButton}</span>
                </button>
              </div>
              <p className="text-xs text-[#64748B]">{t.landing.demoNote}</p>
            </div>

            {/* Right Trust & Verification Summary Panel */}
            <aside className="lg:col-span-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-6 space-y-5">
              <div>
                <h2 className="text-base font-semibold text-[#142D4E] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                  <span>{t.landing.verificationTitle}</span>
                </h2>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {t.landing.verificationBody}
                </p>
              </div>

              <div className="border-t border-[#E2E8F0] pt-4">
                <h3 className="text-sm font-semibold text-[#142D4E] flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                  <span>{t.landing.privacyTitle}</span>
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  {t.landing.privacyBody}
                </p>
              </div>

              <div className="border-t border-[#E2E8F0] pt-4">
                <h3 className="text-sm font-semibold text-[#92400E] flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                  <span>{t.landing.fraudTitle}</span>
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  {t.landing.fraudBody}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Popular Welfare Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#142D4E] tracking-tight">
            {t.landing.categoriesTitle}
          </h2>
          <p className="mt-1 text-sm text-[#475569]">{t.landing.categoriesSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SCHEME_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              disabled={isLoading}
              onClick={() =>
                onNaturalQuerySubmit(
                  `Find verified Central and West Bengal government schemes in ${category}.`,
                  category
                )
              }
              className="flex items-center justify-between gap-3 p-4 bg-white border border-[#E2E8F0] hover:border-[#2563EB] rounded-xl text-left transition-colors cursor-pointer min-h-[52px] group"
            >
              <span className="flex items-center gap-3 min-w-0">
                <span className="shrink-0">{CATEGORY_ICON_MAP[category]}</span>
                <span className="text-sm font-medium text-[#172033] group-hover:text-[#2563EB] truncate">
                  {t.categories[category]}
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#2563EB] shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-[#142D4E] tracking-tight mb-8">
            {t.landing.howItWorksTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.landing.steps.map((step) => (
              <div key={step.title} className="space-y-2 border-t border-[#E2E8F0] pt-4">
                <h3 className="text-base font-semibold text-[#142D4E]">{step.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
