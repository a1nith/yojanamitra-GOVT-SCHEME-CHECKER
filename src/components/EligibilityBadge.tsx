import React from 'react';
import { AlertCircle, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { ApplicationStatus, EligibilityLabel } from '../types/scheme';

interface EligibilityBadgeProps {
  label: EligibilityLabel;
  t: TranslationDictionary;
}

export const EligibilityBadge: React.FC<EligibilityBadgeProps> = ({ label, t }) => {
  const text = t.results.eligibilityLabels[label];

  switch (label) {
    case 'LIKELY_ELIGIBLE':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#ECFDF5] text-[#15803D] border border-[#BBF7D0] whitespace-nowrap shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{text}</span>
        </span>
      );
    case 'POSSIBLY_ELIGIBLE':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A] whitespace-nowrap shrink-0">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{text}</span>
        </span>
      );
    case 'NOT_MATCHING':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA] whitespace-nowrap shrink-0">
          <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{text}</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1] whitespace-nowrap shrink-0">
          <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{text}</span>
        </span>
      );
  }
};

export const AppStatusText: React.FC<{ status: ApplicationStatus; t: TranslationDictionary }> = ({
  status,
  t,
}) => {
  const label = t.results.appStatusLabels[status];
  const colorClass =
    status === 'OPEN'
      ? 'text-[#15803D] font-semibold'
      : status === 'CLOSED'
        ? 'text-[#B91C1C] font-semibold'
        : 'text-[#B45309] font-medium';

  return <span className={colorClass}>{label}</span>;
};
