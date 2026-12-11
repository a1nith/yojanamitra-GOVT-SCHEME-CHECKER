import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Lock, Trash2 } from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { Language, UserProfile } from '../types/scheme';

interface SettingsViewProps {
  t: TranslationDictionary;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  profile: UserProfile;
  onClearSession: () => void;
  onEditProfile: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  t,
  language,
  onLanguageChange,
  profile,
  onClearSession,
  onEditProfile,
}) => {
  const [clearedNotice, setClearedNotice] = useState(false);

  const handleClear = () => {
    onClearSession();
    setClearedNotice(true);
  };

  const filledEntries = Object.entries(profile).filter(
    ([, val]) => val !== null && val !== '' && val !== undefined
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#142D4E] tracking-tight">
          {t.settings.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569]">{t.settings.subtitle}</p>
      </div>

      {/* Language Selection */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
        <h2 className="text-base font-bold text-[#142D4E]">{t.settings.languageHeading}</h2>
        <div className="flex flex-wrap gap-3">
          {(
            [
              { code: 'en', label: 'English' },
              { code: 'hi', label: 'हिन्दी (Hindi)' },
              { code: 'bn', label: 'বাংলা (Bengali)' },
            ] as { code: Language; label: string }[]
          ).map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onLanguageChange(item.code)}
              className={`px-4 py-2.5 text-sm font-medium rounded-lg border cursor-pointer min-h-[44px] ${
                language === item.code
                  ? 'bg-[#142D4E] text-white border-[#142D4E]'
                  : 'bg-white text-[#334155] border-[#CBD5E1] hover:bg-[#F8FAFC]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* Current Session Profile */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-bold text-[#142D4E]">{t.settings.profileHeading}</h2>
          <button
            type="button"
            onClick={onEditProfile}
            className="text-xs font-semibold text-[#2563EB] hover:underline cursor-pointer"
          >
            {t.results.refineProfile}
          </button>
        </div>

        {filledEntries.length === 0 ? (
          <p className="text-sm text-[#64748B]">No profile details stored in this session yet.</p>
        ) : (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {filledEntries.map(([key, val]) => (
              <div key={key} className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                <dt className="text-xs font-medium text-[#64748B] capitalize">
                  {key.replace(/([A-Z])/g, ' $1')}
                </dt>
                <dd className="text-sm font-medium text-[#172033] mt-0.5 break-words">
                  {String(val)}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      {/* Privacy & Fraud Awareness */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
          <h2 className="text-base font-bold text-[#142D4E] flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
            <span>{t.settings.privacyHeading}</span>
          </h2>
          <ul className="space-y-2 text-sm text-[#334155] list-disc list-inside">
            {t.settings.privacyPoints.map((pt, idx) => (
              <li key={idx}>{pt}</li>
            ))}
          </ul>
        </section>

        <section className="bg-[#FFFBEB] border border-[#FDE68A] rounded-xl p-6 space-y-3">
          <h2 className="text-base font-bold text-[#92400E] flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
            <span>{t.settings.fraudHeading}</span>
          </h2>
          <ul className="space-y-2 text-sm text-[#78350F] list-disc list-inside">
            {t.settings.fraudPoints.map((pt, idx) => (
              <li key={idx}>{pt}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Clear Session Data */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#142D4E]">{t.settings.clearSessionButton}</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            {t.settings.clearSessionConfirm}
          </p>
        </div>
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] hover:bg-[#FEE2E2] rounded-lg cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
        >
          <Trash2 className="w-4 h-4" aria-hidden="true" />
          <span>{t.settings.clearSessionButton}</span>
        </button>
      </section>

      {clearedNotice && (
        <div
          role="status"
          className="flex items-center gap-2 p-3.5 rounded-lg bg-[#ECFDF5] border border-[#BBF7D0] text-sm text-[#15803D]"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.settings.sessionClearedNotice}</span>
        </div>
      )}
    </div>
  );
};
