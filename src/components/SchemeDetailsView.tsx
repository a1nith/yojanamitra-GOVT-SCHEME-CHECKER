import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ExternalLink,
  GitCompare,
  HelpCircle,
  Phone,
  ShieldCheck,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { Language, SchemeResult } from '../types/scheme';
import { sanitizeExternalUrl } from '../utils/clientValidation';
import { AppStatusText, EligibilityBadge } from './EligibilityBadge';
import { DetailTabTarget } from './ResultsDashboard';

interface SchemeDetailsViewProps {
  scheme: SchemeResult;
  initialTab: DetailTabTarget;
  language: Language;
  t: TranslationDictionary;
  onBack: () => void;
  isSaved: boolean;
  onToggleSave: (scheme: SchemeResult) => void;
  isCompared: boolean;
  onToggleCompare: (scheme: SchemeResult) => void;
  onOpenDocAssistant: () => void;
}

export const SchemeDetailsView: React.FC<SchemeDetailsViewProps> = ({
  scheme,
  initialTab,
  language,
  t,
  onBack,
  isSaved,
  onToggleSave,
  isCompared,
  onToggleCompare,
  onOpenDocAssistant,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTabTarget>(initialTab);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, scheme.id]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const safeOfficialUrl = sanitizeExternalUrl(scheme.source_url);

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const text = `${scheme.scheme_name}. ${scheme.short_description}. ${scheme.benefit_summary}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'hi' ? 'hi-IN' : language === 'bn' ? 'bn-IN' : 'en-IN';
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#142D4E] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.details.backToResults}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {typeof window !== 'undefined' && 'speechSynthesis' in window && (
            <button
              type="button"
              onClick={handleToggleSpeech}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#CBD5E1] rounded-lg text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.details.stopReading}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.details.readAloud}</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => onToggleSave(scheme)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#CBD5E1] rounded-lg text-[#142D4E] hover:bg-[#F8FAFC] cursor-pointer"
          >
            {isSaved ? (
              <BookmarkCheck className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
            ) : (
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{isSaved ? t.results.card.savedScheme : t.results.card.saveScheme}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(scheme)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#CBD5E1] rounded-lg text-[#142D4E] hover:bg-[#F8FAFC] cursor-pointer"
          >
            <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isCompared ? t.results.card.compareAdded : t.results.card.compareAdd}</span>
          </button>
        </div>
      </div>

      {/* Header Card with Prominent VERIFY ON OFFICIAL PORTAL Action */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span className="font-semibold text-[#142D4E]">
              {scheme.level}
              {scheme.state ? ` · ${scheme.state}` : ''}
            </span>
            <span aria-hidden="true">·</span>
            <span>{scheme.category}</span>
            <span aria-hidden="true">·</span>
            <AppStatusText status={scheme.application_status} t={t} />
          </div>
          <EligibilityBadge label={scheme.eligibility_label} t={t} />
        </div>

        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142D4E] tracking-tight">
            {scheme.scheme_name}
          </h1>
          <p className="text-sm text-[#475569]">{scheme.authority}</p>
        </div>

        <p className="text-base text-[#172033] leading-relaxed">{scheme.short_description}</p>

        {/* Prominent Verify on Official Portal CTA */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E2E8F0]">
          <div className="text-xs text-[#475569] space-y-0.5">
            <div>
              <span className="font-semibold text-[#142D4E]">
                {t.results.card.officialSource}:{' '}
              </span>
              <span>{scheme.source_title}</span>
            </div>
            <div className="font-mono-tabular">
              {t.results.card.lastVerified}:{' '}
              {scheme.last_verified
                ? new Date(scheme.last_verified).toLocaleString()
                : t.results.card.unverifiedDate}
            </div>
          </div>

          {safeOfficialUrl ? (
            <a
              href={safeOfficialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>{t.details.verifyOnOfficialPortal}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <a
              href="https://www.myscheme.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#142D4E] hover:bg-[#1E3F6B] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>{t.details.verifyOnOfficialPortal} (myscheme.gov.in)</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>

        {!safeOfficialUrl && (
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-xs text-[#92400E]">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.details.noOfficialUrlWarning}</span>
          </div>
        )}

        {/* Mandatory Notice */}
        <div
          role="note"
          className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#475569] leading-relaxed"
        >
          {t.details.mandatoryDisclaimer}
        </div>
      </div>

      {/* Section Tabs */}
      <div
        role="tablist"
        aria-label="Scheme detail sections"
        className="flex flex-wrap gap-1 p-1 bg-[#E2E8F0]/60 rounded-lg border border-[#CBD5E1]"
      >
        {(
          [
            { key: 'overview', label: t.details.tabs.overview },
            { key: 'eligibility', label: t.details.tabs.eligibility },
            { key: 'documents', label: t.details.tabs.documents },
            { key: 'apply', label: t.details.tabs.apply },
          ] as { key: DetailTabTarget; label: string }[]
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
              activeTab === tab.key
                ? 'bg-white text-[#142D4E] shadow-xs'
                : 'text-[#475569] hover:text-[#142D4E]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-[#142D4E] mb-2">
                {t.results.card.benefits}
              </h2>
              <p className="text-sm text-[#334155] leading-relaxed">{scheme.benefit_summary}</p>
            </div>

            {scheme.financial_assistance_verified && (
              <div className="p-4 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                <h3 className="text-sm font-semibold text-[#142D4E]">
                  {t.results.card.financialAssistance}
                </h3>
                <p className="mt-1 text-sm text-[#334155]">
                  {scheme.financial_assistance_verified}
                </p>
              </div>
            )}

            {scheme.overlap_restrictions && (
              <div className="p-4 rounded-lg bg-[#FFFBEB] border border-[#FDE68A]">
                <h3 className="text-sm font-semibold text-[#92400E]">
                  {t.details.overlapHeading}
                </h3>
                <p className="mt-1 text-sm text-[#78350F]">{scheme.overlap_restrictions}</p>
              </div>
            )}

            <div className="pt-4 border-t border-[#E2E8F0] space-y-2">
              <h3 className="text-sm font-semibold text-[#142D4E] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                <span>{t.details.sourcesHeading}</span>
              </h3>
              <p className="text-sm text-[#475569]">{scheme.source_evidence_summary}</p>
              {scheme.additional_sources.length > 0 && (
                <ul className="space-y-1 pt-1">
                  {scheme.additional_sources.map((src, idx) => (
                    <li key={idx} className="text-xs">
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline inline-flex items-center gap-1"
                      >
                        <span>
                          {src.title} ({src.authority})
                        </span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {activeTab === 'eligibility' && (
          <div className="space-y-6">
            {scheme.conflicting_info && (
              <div className="p-4 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] space-y-1">
                <h3 className="text-sm font-bold text-[#92400E]">{t.details.conflictHeading}</h3>
                <p className="text-sm text-[#78350F]">{scheme.conflicting_info.summary}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#15803D] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.details.matchedHeading}</span>
                </h3>
                {scheme.matched_criteria.length > 0 ? (
                  <ul className="space-y-1.5 text-sm text-[#334155] list-disc list-inside">
                    {scheme.matched_criteria.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-[#64748B]">None confirmed yet.</p>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#B45309] flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.details.unknownHeading}</span>
                </h3>
                {scheme.unknown_criteria.length > 0 ? (
                  <ul className="space-y-1.5 text-sm text-[#334155] list-disc list-inside">
                    {scheme.unknown_criteria.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-[#64748B]">No unconfirmed conditions flagged.</p>
                )}
              </div>
            </div>

            {scheme.unmet_criteria.length > 0 && (
              <div className="p-4 rounded-lg bg-[#FEF2F2] border border-[#FECACA] space-y-2">
                <h3 className="text-sm font-bold text-[#B91C1C] flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.details.unmetHeading}</span>
                </h3>
                <ul className="space-y-1 text-sm text-[#7F1D1D] list-disc list-inside">
                  {scheme.unmet_criteria.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>
            )}

            {scheme.exclusions.length > 0 && (
              <div className="pt-4 border-t border-[#E2E8F0] space-y-2">
                <h3 className="text-sm font-bold text-[#142D4E]">{t.details.exclusionsHeading}</h3>
                <ul className="space-y-1 text-sm text-[#475569] list-disc list-inside">
                  {scheme.exclusions.map((ex, idx) => (
                    <li key={idx}>{ex}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-[#142D4E]">{t.details.tabs.documents}</h2>
              <button
                type="button"
                onClick={onOpenDocAssistant}
                className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
              >
                {t.nav.documents} →
              </button>
            </div>

            {scheme.documents_required.length === 0 ? (
              <p className="text-sm text-[#64748B]">
                Verify required document list directly on the official portal.
              </p>
            ) : (
              <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg">
                {scheme.documents_required.map((doc, idx) => {
                  const docUrl = sanitizeExternalUrl(doc.official_service_url);
                  return (
                    <div key={idx} className="p-4 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#142D4E]">{doc.name}</h3>
                        <span className="text-xs font-medium text-[#475569]">
                          {t.documents.types[doc.requirement_type]}
                          {doc.category_specific ? ` · ${doc.category_specific}` : ''}
                        </span>
                      </div>
                      <p className="text-sm text-[#334155]">{doc.explanation}</p>
                      <div className="text-xs text-[#64748B] flex flex-wrap gap-x-4 gap-y-1 pt-1">
                        <span>
                          <strong>{t.documents.issuingAuthority}:</strong> {doc.issuing_authority}
                        </span>
                        <span>
                          <strong>{t.documents.whereToObtain}:</strong> {doc.where_to_obtain}
                        </span>
                        {docUrl && (
                          <a
                            href={docUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#2563EB] hover:underline inline-flex items-center gap-1"
                          >
                            <span>{t.documents.officialServiceLink}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'apply' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-[#142D4E]">{t.details.tabs.apply}</h2>

            {scheme.application_steps.length === 0 ? (
              <p className="text-sm text-[#64748B]">
                Follow official instructions on the government portal linked above.
              </p>
            ) : (
              <ol className="space-y-3">
                {scheme.application_steps.map((s, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3.5 p-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC]"
                  >
                    <span className="w-6 h-6 rounded-md bg-[#142D4E] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="space-y-1">
                      <p className="text-sm text-[#172033] leading-relaxed">{s.step}</p>
                      <span className="inline-block text-xs font-medium text-[#64748B]">
                        {s.source_type === 'official'
                          ? t.details.officialStepBadge
                          : t.details.generalGuidanceBadge}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            )}

            {scheme.helpdesk_info && (
              <div className="p-4 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] flex items-start gap-2.5 text-sm text-[#1E3A8A]">
                <Phone className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-semibold block">{t.details.helpdeskHeading}</span>
                  <span>{scheme.helpdesk_info}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
