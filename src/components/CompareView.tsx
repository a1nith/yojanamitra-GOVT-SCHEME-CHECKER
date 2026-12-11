import React from 'react';
import { ExternalLink, GitCompare, Trash2 } from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { SchemeResult } from '../types/scheme';
import { sanitizeExternalUrl } from '../utils/clientValidation';
import { AppStatusText, EligibilityBadge } from './EligibilityBadge';

interface CompareViewProps {
  t: TranslationDictionary;
  schemes: SchemeResult[];
  onRemove: (schemeId: string) => void;
  onOpenScheme: (scheme: SchemeResult) => void;
  onGoResults: () => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  t,
  schemes,
  onRemove,
  onOpenScheme,
  onGoResults,
}) => {
  if (schemes.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-8 text-center space-y-4">
          <GitCompare className="w-8 h-8 text-[#64748B] mx-auto" aria-hidden="true" />
          <h1 className="text-xl font-bold text-[#142D4E]">{t.compare.emptyTitle}</h1>
          <p className="text-sm text-[#475569]">{t.compare.emptySubtitle}</p>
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#142D4E] tracking-tight">
          {t.compare.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569]">{t.compare.subtitle}</p>
      </div>

      <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <th className="p-4 text-xs font-semibold uppercase tracking-wide text-[#64748B] w-48">
                Parameter
              </th>
              {schemes.map((scheme) => (
                <th key={scheme.id} className="p-4 align-top min-w-[240px]">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenScheme(scheme)}
                      className="text-sm font-bold text-[#142D4E] hover:text-[#2563EB] text-left cursor-pointer"
                    >
                      {scheme.scheme_name}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(scheme.id)}
                      aria-label={`${t.compare.removeScheme} ${scheme.scheme_name}`}
                      className="p-1 text-[#64748B] hover:text-[#B91C1C] cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] text-sm">
            <tr>
              <td className="p-4 font-semibold text-[#142D4E] align-top">
                {t.compare.rows.levelAuthority}
              </td>
              {schemes.map((s) => (
                <td key={s.id} className="p-4 align-top text-[#334155]">
                  <div className="font-medium text-[#142D4E]">
                    {s.level}
                    {s.state ? ` (${s.state})` : ''}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">{s.authority}</div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#142D4E] align-top">
                {t.compare.rows.eligibility}
              </td>
              {schemes.map((s) => (
                <td key={s.id} className="p-4 align-top">
                  <EligibilityBadge label={s.eligibility_label} t={t} />
                  {s.unknown_criteria.length > 0 && (
                    <p className="mt-2 text-xs text-[#64748B]">
                      {s.unknown_criteria[0]}
                    </p>
                  )}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#142D4E] align-top">
                {t.compare.rows.benefits}
              </td>
              {schemes.map((s) => (
                <td key={s.id} className="p-4 align-top text-xs text-[#334155] leading-relaxed">
                  {s.benefit_summary}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#142D4E] align-top">
                {t.compare.rows.financialSupport}
              </td>
              {schemes.map((s) => (
                <td key={s.id} className="p-4 align-top text-xs text-[#334155]">
                  {s.financial_assistance_verified || 'Verify exact amount on official portal'}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#142D4E] align-top">
                {t.compare.rows.mandatoryDocs}
              </td>
              {schemes.map((s) => {
                const mandatory = s.documents_required.filter(
                  (d) => d.requirement_type === 'mandatory'
                );
                return (
                  <td key={s.id} className="p-4 align-top text-xs text-[#334155]">
                    {mandatory.length > 0 ? (
                      <ul className="list-disc list-inside space-y-1">
                        {mandatory.map((d, idx) => (
                          <li key={idx}>{d.name}</li>
                        ))}
                      </ul>
                    ) : (
                      <span>Check official portal</span>
                    )}
                  </td>
                );
              })}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#142D4E] align-top">
                {t.compare.rows.applicationMode}
              </td>
              {schemes.map((s) => (
                <td key={s.id} className="p-4 align-top text-xs text-[#334155]">
                  {s.application_mode}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#142D4E] align-top">
                {t.compare.rows.applicationStatus}
              </td>
              {schemes.map((s) => (
                <td key={s.id} className="p-4 align-top text-xs">
                  <AppStatusText status={s.application_status} t={t} />
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#142D4E] align-top">
                {t.compare.rows.overlapNotes}
              </td>
              {schemes.map((s) => (
                <td key={s.id} className="p-4 align-top text-xs text-[#475569]">
                  {s.overlap_restrictions || 'Verify non-duplication rules on official portal.'}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-[#142D4E] align-top">
                {t.compare.rows.officialSource}
              </td>
              {schemes.map((s) => {
                const url = sanitizeExternalUrl(s.source_url);
                return (
                  <td key={s.id} className="p-4 align-top text-xs">
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline"
                      >
                        <span>{t.results.card.verifyOnPortal}</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-[#64748B]">Verify on myscheme.gov.in</span>
                    )}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
