import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  CheckSquare,
  ChevronRight,
  ExternalLink,
  FileText,
  GitCompare,
  HelpCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import {
  DiscoveryResponse,
  EligibilityLabel,
  SCHEME_CATEGORIES,
  SchemeResult,
} from '../types/scheme';
import { sanitizeExternalUrl } from '../utils/clientValidation';
import { AppStatusText, EligibilityBadge } from './EligibilityBadge';

export type DetailTabTarget = 'overview' | 'eligibility' | 'documents' | 'apply';

interface ResultsDashboardProps {
  t: TranslationDictionary;
  discovery: DiscoveryResponse | null;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onEditProfile: () => void;
  onOpenScheme: (scheme: SchemeResult, initialTab?: DetailTabTarget) => void;
  savedIds: Set<string>;
  onToggleSave: (scheme: SchemeResult) => void;
  compareIds: Set<string>;
  onToggleCompare: (scheme: SchemeResult) => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  t,
  discovery,
  isLoading,
  error,
  onRetry,
  onEditProfile,
  onOpenScheme,
  savedIds,
  onToggleSave,
  compareIds,
  onToggleCompare,
}) => {
  const [searchFilter, setSearchFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'Central' | 'State'>('ALL');
  const [eligibilityFilter, setEligibilityFilter] = useState<'ALL' | EligibilityLabel>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  const filteredResults = useMemo(() => {
    if (!discovery?.results) return [];
    const q = searchFilter.trim().toLowerCase();
    return discovery.results.filter((s) => {
      if (levelFilter !== 'ALL' && s.level !== levelFilter) return false;
      if (eligibilityFilter !== 'ALL' && s.eligibility_label !== eligibilityFilter) return false;
      if (categoryFilter !== 'ALL' && s.category !== categoryFilter) return false;
      if (q) {
        const hay = `${s.scheme_name} ${s.official_name_en} ${s.authority} ${s.short_description} ${s.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [discovery, searchFilter, levelFilter, eligibilityFilter, categoryFilter]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-2">
          <h2 className="text-lg font-semibold text-[#142D4E]">{t.results.loadingTitle}</h2>
          <p className="text-sm text-[#475569]">{t.results.loadingSubtitle}</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" aria-busy="true">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4 animate-pulse"
            >
              <div className="h-4 bg-[#E2E8F0] rounded w-1/3" />
              <div className="h-6 bg-[#E2E8F0] rounded w-3/4" />
              <div className="h-16 bg-[#F1F5F9] rounded" />
              <div className="h-10 bg-[#F1F5F9] rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div
          role="alert"
          className="bg-white border border-[#FECACA] rounded-xl p-8 text-center space-y-4"
        >
          <AlertTriangle className="w-8 h-8 text-[#B91C1C] mx-auto" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#142D4E]">{t.results.errorTitle}</h2>
          <p className="text-sm text-[#475569]">{error}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg cursor-pointer min-h-[44px]"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>{t.results.retryButton}</span>
            </button>
            <button
              type="button"
              onClick={onEditProfile}
              className="px-4 py-2.5 text-sm font-medium text-[#142D4E] bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg cursor-pointer min-h-[44px]"
            >
              {t.results.refineProfile}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!discovery) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-8 text-center space-y-4">
          <Search className="w-8 h-8 text-[#64748B] mx-auto" aria-hidden="true" />
          <h2 className="text-xl font-bold text-[#142D4E]">{t.results.emptyTitle}</h2>
          <p className="text-sm text-[#475569]">{t.results.emptySubtitle}</p>
          <button
            type="button"
            onClick={onEditProfile}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#142D4E] hover:bg-[#1E3F6B] rounded-lg cursor-pointer min-h-[44px]"
          >
            {t.nav.startAssessment}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header & Grounding Verification Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142D4E] tracking-tight">
            {t.results.title}
          </h1>
          <p className="mt-1 text-sm text-[#475569]">{t.results.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border ${
              discovery.grounding_available
                ? 'bg-[#ECFDF5] text-[#15803D] border-[#BBF7D0]'
                : 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {discovery.grounding_available
                ? t.results.groundingVerifiedLabel
                : t.results.groundingUnavailableLabel}
            </span>
          </span>

          <button
            type="button"
            onClick={onEditProfile}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#142D4E] bg-white border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg cursor-pointer min-h-[40px]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.results.refineProfile}</span>
          </button>
        </div>
      </div>

      {/* Notice if grounding had an issue */}
      {discovery.error_notice && (
        <div
          role="status"
          className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-sm text-[#92400E]"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{discovery.error_notice}</span>
        </div>
      )}

      {/* Understood Profile Summary & Questions to Confirm */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-1.5">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
            {t.results.profileSummaryLabel}
          </h2>
          <p className="text-sm text-[#172033] leading-relaxed">{discovery.profile_summary}</p>
          <p className="text-xs text-[#64748B] font-mono-tabular pt-1">
            {t.results.retrievedAtLabel}: {new Date(discovery.retrieval_timestamp).toLocaleString()}
          </p>
        </div>

        <div className="lg:col-span-5 lg:border-l lg:border-[#E2E8F0] lg:pl-6 space-y-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-[#B45309] flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.results.questionsToConfirmTitle}</span>
          </h2>
          {discovery.questions_to_confirm.length > 0 ? (
            <ul className="space-y-1 text-sm text-[#334155] list-disc list-inside">
              {discovery.questions_to_confirm.slice(0, 4).map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#64748B]">No critical missing questions flagged.</p>
          )}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder={t.results.searchFilterPlaceholder}
            aria-label={t.results.searchFilterPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-sm border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#2563EB] min-h-[40px]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-0.5 bg-[#F1F5F9] rounded-lg border border-[#E2E8F0]">
            {(
              [
                { val: 'ALL', label: t.results.filterAllLevels },
                { val: 'Central', label: t.results.filterCentral },
                { val: 'State', label: t.results.filterState },
              ] as const
            ).map((btn) => (
              <button
                key={btn.val}
                type="button"
                onClick={() => setLevelFilter(btn.val)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  levelFilter === btn.val
                    ? 'bg-white text-[#142D4E] shadow-xs'
                    : 'text-[#475569] hover:text-[#142D4E]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <select
            aria-label={t.results.filterAllEligibility}
            value={eligibilityFilter}
            onChange={(e) => setEligibilityFilter(e.target.value as any)}
            className="px-3 py-2 text-xs font-medium bg-white border border-[#CBD5E1] rounded-lg text-[#172033] min-h-[40px]"
          >
            <option value="ALL">{t.results.filterAllEligibility}</option>
            <option value="LIKELY_ELIGIBLE">{t.results.eligibilityLabels.LIKELY_ELIGIBLE}</option>
            <option value="POSSIBLY_ELIGIBLE">{t.results.eligibilityLabels.POSSIBLY_ELIGIBLE}</option>
            <option value="NOT_ENOUGH_INFORMATION">
              {t.results.eligibilityLabels.NOT_ENOUGH_INFORMATION}
            </option>
            <option value="NOT_MATCHING">{t.results.eligibilityLabels.NOT_MATCHING}</option>
          </select>

          <select
            aria-label={t.results.filterAllCategories}
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-xs font-medium bg-white border border-[#CBD5E1] rounded-lg text-[#172033] min-h-[40px] max-w-[200px]"
          >
            <option value="ALL">{t.results.filterAllCategories}</option>
            {SCHEME_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {t.categories[cat]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {filteredResults.length === 0 ? (
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center space-y-3">
          <h3 className="text-lg font-semibold text-[#142D4E]">{t.results.emptyTitle}</h3>
          <p className="text-sm text-[#475569]">{t.results.emptySubtitle}</p>
          <button
            type="button"
            onClick={() => {
              setSearchFilter('');
              setLevelFilter('ALL');
              setEligibilityFilter('ALL');
              setCategoryFilter('ALL');
            }}
            className="px-4 py-2 text-sm font-medium text-[#2563EB] hover:underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredResults.map((scheme) => {
            const safeOfficialUrl = sanitizeExternalUrl(scheme.source_url);
            const isSaved = savedIds.has(scheme.id);
            const isCompared = compareIds.has(scheme.id);

            return (
              <article
                key={scheme.id}
                className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  {/* Quiet unboxed metadata line (Zero-pill discipline) */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#142D4E]">
                        {scheme.level}
                        {scheme.state ? ` (${scheme.state})` : ''}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{scheme.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{scheme.application_mode}</span>
                    </div>
                    <EligibilityBadge label={scheme.eligibility_label} t={t} />
                  </div>

                  {/* Official Name & Authority */}
                  <div>
                    <h2 className="text-lg font-bold text-[#142D4E] leading-snug">
                      {scheme.scheme_name}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#475569]">{scheme.authority}</p>
                  </div>

                  {/* Short Description */}
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {scheme.short_description}
                  </p>

                  {/* Benefits & Verified Financial Assistance */}
                  <div className="bg-[#F8FAFC] rounded-lg p-3.5 space-y-1.5 text-sm">
                    <div>
                      <span className="font-semibold text-[#142D4E]">
                        {t.results.card.benefits}:{' '}
                      </span>
                      <span className="text-[#334155]">{scheme.benefit_summary}</span>
                    </div>
                    {scheme.financial_assistance_verified && (
                      <div className="text-xs text-[#475569]">
                        <span className="font-semibold text-[#142D4E]">
                          {t.results.card.financialAssistance}:{' '}
                        </span>
                        <span>{scheme.financial_assistance_verified}</span>
                      </div>
                    )}
                  </div>

                  {/* Eligibility Breakdown Preview */}
                  <div className="space-y-2 text-xs">
                    {scheme.matched_criteria.length > 0 && (
                      <div>
                        <span className="font-semibold text-[#15803D]">
                          {t.results.card.whyMatch}:{' '}
                        </span>
                        <span className="text-[#334155]">
                          {scheme.matched_criteria.slice(0, 2).join('; ')}
                        </span>
                      </div>
                    )}
                    {scheme.unmet_criteria.length > 0 && (
                      <div>
                        <span className="font-semibold text-[#B91C1C]">
                          {t.results.card.unmetCriteria}:{' '}
                        </span>
                        <span className="text-[#7F1D1D]">
                          {scheme.unmet_criteria.slice(0, 2).join('; ')}
                        </span>
                      </div>
                    )}
                    {scheme.unknown_criteria.length > 0 && (
                      <div>
                        <span className="font-semibold text-[#B45309]">
                          {t.results.card.missingInfo}:{' '}
                        </span>
                        <span className="text-[#78350F]">
                          {scheme.unknown_criteria.slice(0, 2).join('; ')}
                        </span>
                      </div>
                    )}
                    {scheme.exclusions.length > 0 && (
                      <div>
                        <span className="font-semibold text-[#475569]">
                          {t.results.card.exclusions}:{' '}
                        </span>
                        <span className="text-[#64748B]">{scheme.exclusions[0]}</span>
                      </div>
                    )}
                  </div>

                  {/* Metadata Summary Grid */}
                  <div className="pt-2 border-t border-[#E2E8F0] grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                    <div>
                      <span className="text-[#64748B] block">{t.results.card.documentsCount}</span>
                      <span className="font-medium text-[#172033] tabular-nums">
                        {scheme.documents_required.length} listed
                      </span>
                    </div>
                    <div>
                      <span className="text-[#64748B] block">
                        {t.results.card.applicationStatus}
                      </span>
                      <AppStatusText status={scheme.application_status} t={t} />
                    </div>
                    <div>
                      <span className="text-[#64748B] block">{t.results.card.officialSource}</span>
                      <span className="font-medium text-[#142D4E] truncate block">
                        {scheme.source_authority}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#64748B] block">{t.results.card.lastVerified}</span>
                      <span className="font-mono-tabular text-[#475569]">
                        {scheme.last_verified
                          ? new Date(scheme.last_verified).toLocaleDateString()
                          : t.results.card.unverifiedDate}
                      </span>
                    </div>
                  </div>
                </div>

                {/* All 7 Required Card Actions */}
                <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenScheme(scheme, 'overview')}
                      className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-white bg-[#142D4E] hover:bg-[#1E3F6B] rounded-lg cursor-pointer min-h-[36px]"
                    >
                      <span>{t.results.card.viewDetails}</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenScheme(scheme, 'eligibility')}
                      className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-[#142D4E] bg-[#F8FAFC] border border-[#CBD5E1] hover:bg-[#F1F5F9] rounded-lg cursor-pointer min-h-[36px]"
                    >
                      <CheckSquare className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.results.card.checkEligibility}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenScheme(scheme, 'documents')}
                      className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-[#142D4E] bg-[#F8FAFC] border border-[#CBD5E1] hover:bg-[#F1F5F9] rounded-lg cursor-pointer min-h-[36px]"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.results.card.viewDocs}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenScheme(scheme, 'apply')}
                      className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-[#142D4E] bg-[#F8FAFC] border border-[#CBD5E1] hover:bg-[#F1F5F9] rounded-lg cursor-pointer min-h-[36px]"
                    >
                      <span>{t.results.card.howToApply}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleSave(scheme)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                          isSaved
                            ? 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                            : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#142D4E]'
                        }`}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isSaved ? t.results.card.savedScheme : t.results.card.saveScheme}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleCompare(scheme)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                          isCompared
                            ? 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                            : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#142D4E]'
                        }`}
                      >
                        <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {isCompared ? t.results.card.compareAdded : t.results.card.compareAdd}
                        </span>
                      </button>
                    </div>

                    {safeOfficialUrl ? (
                      <a
                        href={safeOfficialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap"
                      >
                        <span>{t.results.card.verifyOnPortal}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href="https://www.myscheme.gov.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] hover:underline whitespace-nowrap"
                      >
                        <span>myscheme.gov.in</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="text-xs text-[#64748B] text-center pt-2">
        {t.results.maxEightNote} · {discovery.disclaimer}
      </p>
    </div>
  );
};
