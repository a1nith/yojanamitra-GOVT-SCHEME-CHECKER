import React from 'react';
import { AlertTriangle, Bookmark, ExternalLink, Trash2 } from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { SchemeResult } from '../types/scheme';
import { sanitizeExternalUrl } from '../utils/clientValidation';
import { AppStatusText, EligibilityBadge } from './EligibilityBadge';

interface SavedSchemesViewProps {
  t: TranslationDictionary;
  savedSchemes: SchemeResult[];
  onRemove: (schemeId: string) => void;
  onOpenScheme: (scheme: SchemeResult) => void;
  onGoResults: () => void;
}

export const SavedSchemesView: React.FC<SavedSchemesViewProps> = ({
  t,
  savedSchemes,
  onRemove,
  onOpenScheme,
  onGoResults,
}) => {
  // Benefit Overlap Checker: flag when multiple schemes in the same category or explicit overlap restrictions exist
  const overlapWarnings: string[] = [];
  const categoryCounts = new Map<string, string[]>();
  for (const s of savedSchemes) {
    const list = categoryCounts.get(s.category) || [];
    list.push(s.scheme_name);
    categoryCounts.set(s.category, list);
    if (s.overlap_restrictions) {
      overlapWarnings.push(`${s.scheme_name}: ${s.overlap_restrictions}`);
    }
  }
  categoryCounts.forEach((names, cat) => {
    if (names.length > 1) {
      overlapWarnings.unshift(
        `Multiple schemes saved in "${cat}" (${names.join(' & ')}). Many scholarships, pensions, and health insurance programs prohibit drawing duplicate benefits simultaneously—check official rules before applying to both.`
      );
    }
  });

  if (savedSchemes.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-8 text-center space-y-4">
          <Bookmark className="w-8 h-8 text-[#64748B] mx-auto" aria-hidden="true" />
          <h1 className="text-xl font-bold text-[#142D4E]">{t.saved.emptyTitle}</h1>
          <p className="text-sm text-[#475569]">{t.saved.emptySubtitle}</p>
          <button
            type="button"
            onClick={onGoResults}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#142D4E] hover:bg-[#1E3F6B] rounded-lg cursor-pointer min-h-[44px]"
          >
            {t.nav.results}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#142D4E] tracking-tight">
          {t.saved.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569]">{t.saved.subtitle}</p>
      </div>

      {overlapWarnings.length > 0 && (
        <div className="p-4 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] space-y-2">
          <h2 className="text-sm font-bold text-[#92400E] flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.saved.overlapWarningTitle}</span>
          </h2>
          <ul className="space-y-1 text-xs text-[#78350F] list-disc list-inside">
            {overlapWarnings.map((w, idx) => (
              <li key={idx}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-4">
        {savedSchemes.map((scheme) => {
          const url = sanitizeExternalUrl(scheme.source_url);
          return (
            <div
              key={scheme.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#142D4E]">{scheme.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{scheme.category}</span>
                  <span aria-hidden="true">·</span>
                  <AppStatusText status={scheme.application_status} t={t} />
                </div>
                <button
                  type="button"
                  onClick={() => onOpenScheme(scheme)}
                  className="text-lg font-bold text-[#142D4E] hover:text-[#2563EB] text-left cursor-pointer block"
                >
                  {scheme.scheme_name}
                </button>
                <p className="text-xs text-[#475569]">{scheme.benefit_summary}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <EligibilityBadge label={scheme.eligibility_label} t={t} />
                {url && (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg whitespace-nowrap"
                  >
                    <span>{t.results.card.verifyOnPortal}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => onRemove(scheme.id)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#B91C1C] bg-[#FEF2F2] hover:bg-[#FEE2E2] rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.saved.removeSaved}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
