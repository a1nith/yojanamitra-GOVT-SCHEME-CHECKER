import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, FileCheck2 } from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { DocumentChecklistStatus, DocumentRequirement, SchemeResult } from '../types/scheme';
import { sanitizeExternalUrl } from '../utils/clientValidation';

interface DocumentAssistantViewProps {
  t: TranslationDictionary;
  schemes: SchemeResult[];
  docStatuses: Record<string, DocumentChecklistStatus>;
  onUpdateDocStatus: (docKey: string, status: DocumentChecklistStatus) => void;
  onGoDiscover: () => void;
}

interface CombinedDocEntry {
  key: string;
  doc: DocumentRequirement;
  schemeNames: string[];
  hasMandatory: boolean;
}

export const DocumentAssistantView: React.FC<DocumentAssistantViewProps> = ({
  t,
  schemes,
  docStatuses,
  onUpdateDocStatus,
  onGoDiscover,
}) => {
  const [viewMode, setViewMode] = useState<'combined' | 'per_scheme'>('combined');

  const combinedDocs = useMemo<CombinedDocEntry[]>(() => {
    const map = new Map<string, CombinedDocEntry>();
    for (const scheme of schemes) {
      for (const doc of scheme.documents_required) {
        const key = doc.name.trim().toLowerCase();
        const existing = map.get(key);
        if (existing) {
          if (!existing.schemeNames.includes(scheme.scheme_name)) {
            existing.schemeNames.push(scheme.scheme_name);
          }
          if (doc.requirement_type === 'mandatory') {
            existing.hasMandatory = true;
          }
        } else {
          map.set(key, {
            key,
            doc,
            schemeNames: [scheme.scheme_name],
            hasMandatory: doc.requirement_type === 'mandatory',
          });
        }
      }
    }
    return Array.from(map.values());
  }, [schemes]);

  const obtainedCount = combinedDocs.filter(
    (entry) => docStatuses[entry.key] === 'obtained'
  ).length;
  const progressPct =
    combinedDocs.length > 0 ? Math.round((obtainedCount / combinedDocs.length) * 100) : 0;

  const missingMandatory = combinedDocs.filter(
    (entry) => entry.hasMandatory && docStatuses[entry.key] !== 'obtained'
  );

  if (schemes.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-8 text-center space-y-4">
          <FileCheck2 className="w-8 h-8 text-[#64748B] mx-auto" aria-hidden="true" />
          <h1 className="text-xl font-bold text-[#142D4E]">{t.documents.emptyTitle}</h1>
          <p className="text-sm text-[#475569]">{t.documents.emptySubtitle}</p>
          <button
            type="button"
            onClick={onGoDiscover}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#142D4E] hover:bg-[#1E3F6B] rounded-lg cursor-pointer min-h-[44px]"
          >
            {t.nav.startAssessment}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#142D4E] tracking-tight">
          {t.documents.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569]">{t.documents.subtitle}</p>
      </div>

      {/* Progress & Missing Detector Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#142D4E]">{t.documents.progressLabel}</span>
            <span className="text-sm font-bold text-[#2563EB] tabular-nums">
              {obtainedCount} / {combinedDocs.length} ({progressPct}%)
            </span>
          </div>
          <div className="h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#15803D] transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2">
          <h2 className="text-sm font-semibold text-[#142D4E] flex items-center gap-1.5">
            {missingMandatory.length > 0 ? (
              <AlertCircle className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
            )}
            <span>{t.documents.missingDetectorTitle}</span>
          </h2>
          {missingMandatory.length === 0 ? (
            <p className="text-xs text-[#15803D]">{t.documents.missingDetectorEmpty}</p>
          ) : (
            <p className="text-xs text-[#78350F]">
              {missingMandatory.map((m) => m.doc.name).join(', ')}
            </p>
          )}
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="inline-flex p-1 bg-[#E2E8F0]/60 rounded-lg border border-[#CBD5E1]">
        <button
          type="button"
          onClick={() => setViewMode('combined')}
          className={`px-4 py-2 text-xs font-semibold rounded-md cursor-pointer ${
            viewMode === 'combined' ? 'bg-white text-[#142D4E] shadow-xs' : 'text-[#475569]'
          }`}
        >
          {t.documents.combinedTab}
        </button>
        <button
          type="button"
          onClick={() => setViewMode('per_scheme')}
          className={`px-4 py-2 text-xs font-semibold rounded-md cursor-pointer ${
            viewMode === 'per_scheme' ? 'bg-white text-[#142D4E] shadow-xs' : 'text-[#475569]'
          }`}
        >
          {t.documents.perSchemeTab}
        </button>
      </div>

      {viewMode === 'combined' ? (
        <div className="space-y-4">
          {combinedDocs.map((entry) => {
            const currentStatus: DocumentChecklistStatus =
              docStatuses[entry.key] || 'not_obtained';
            const serviceUrl = sanitizeExternalUrl(entry.doc.official_service_url);

            return (
              <div
                key={entry.key}
                className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#142D4E]">{entry.doc.name}</h3>
                    <p className="text-xs text-[#64748B]">
                      {entry.hasMandatory
                        ? t.documents.types.mandatory
                        : t.documents.types[entry.doc.requirement_type]}
                      <span aria-hidden="true"> · </span>
                      <span>Required by: {entry.schemeNames.join(', ')}</span>
                    </p>
                  </div>

                  <div
                    role="group"
                    aria-label={`Status for ${entry.doc.name}`}
                    className="inline-flex p-0.5 bg-[#F1F5F9] rounded-lg border border-[#E2E8F0] shrink-0"
                  >
                    {(['not_obtained', 'obtained', 'needs_updating'] as DocumentChecklistStatus[]).map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => onUpdateDocStatus(entry.key, st)}
                          className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                            currentStatus === st
                              ? st === 'obtained'
                                ? 'bg-[#ECFDF5] text-[#15803D] font-semibold'
                                : st === 'needs_updating'
                                  ? 'bg-[#FFFBEB] text-[#B45309] font-semibold'
                                  : 'bg-white text-[#142D4E] shadow-xs'
                              : 'text-[#64748B] hover:text-[#142D4E]'
                          }`}
                        >
                          {t.documents.status[st]}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#E2E8F0] text-xs text-[#334155]">
                  <div>
                    <span className="font-semibold text-[#142D4E]">{t.documents.whyRequired}: </span>
                    <span>{entry.doc.explanation}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#142D4E]">
                      {t.documents.issuingAuthority}:{' '}
                    </span>
                    <span>{entry.doc.issuing_authority}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-[#142D4E]">
                      {t.documents.whereToObtain}:{' '}
                    </span>
                    <span>{entry.doc.where_to_obtain}</span>
                  </div>
                  {entry.doc.renewal_note && (
                    <div>
                      <span className="font-semibold text-[#B45309]">
                        {t.documents.renewalNote}:{' '}
                      </span>
                      <span>{entry.doc.renewal_note}</span>
                    </div>
                  )}
                </div>

                {serviceUrl && (
                  <div className="pt-1">
                    <a
                      href={serviceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>{t.documents.officialServiceLink}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-6">
          {schemes.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-3"
            >
              <h2 className="text-base font-bold text-[#142D4E]">{scheme.scheme_name}</h2>
              <div className="divide-y divide-[#E2E8F0]">
                {scheme.documents_required.map((doc, idx) => {
                  const key = doc.name.trim().toLowerCase();
                  const status = docStatuses[key] || 'not_obtained';
                  return (
                    <div
                      key={idx}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#172033]">{doc.name}</p>
                        <p className="text-xs text-[#64748B]">
                          {t.documents.types[doc.requirement_type]} · {doc.where_to_obtain}
                        </p>
                      </div>
                      <select
                        aria-label={`Status for ${doc.name}`}
                        value={status}
                        onChange={(e) =>
                          onUpdateDocStatus(key, e.target.value as DocumentChecklistStatus)
                        }
                        className="px-3 py-1.5 text-xs border border-[#CBD5E1] rounded-md bg-white text-[#142D4E]"
                      >
                        <option value="not_obtained">{t.documents.status.not_obtained}</option>
                        <option value="obtained">{t.documents.status.obtained}</option>
                        <option value="needs_updating">{t.documents.status.needs_updating}</option>
                      </select>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
