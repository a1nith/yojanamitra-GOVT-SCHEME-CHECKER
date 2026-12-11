import React, { useState } from 'react';
import { Bookmark, Globe, Menu, Settings as SettingsIcon, X } from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { Language } from '../types/scheme';

export type PageView =
  | 'landing'
  | 'profile'
  | 'results'
  | 'details'
  | 'documents'
  | 'compare'
  | 'saved'
  | 'assistant'
  | 'settings';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationDictionary;
  savedCount: number;
  compareCount: number;
  resultsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  language,
  onLanguageChange,
  t,
  savedCount,
  compareCount,
  resultsCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageView) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
      active
        ? 'text-[#142D4E] border-[#2563EB]'
        : 'text-[#475569] border-transparent hover:text-[#142D4E] hover:border-[#CBD5E1]'
    }`;

  return (
    <div className="sticky top-0 z-40 bg-white border-b border-[#E2E8F0]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <button
          type="button"
          onClick={() => handleNav('landing')}
          className="text-xl font-bold tracking-tight text-[#142D4E] whitespace-nowrap shrink-0 font-display cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          {t.brandName}
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => handleNav('landing')}
            className={navLinkClass(currentPage === 'landing')}
          >
            {t.nav.discover}
          </button>
          <button
            type="button"
            onClick={() => handleNav('results')}
            className={navLinkClass(currentPage === 'results' || currentPage === 'details')}
          >
            {t.nav.results}
            {resultsCount > 0 ? <span className="ml-1 text-xs text-[#64748B] tabular-nums">({resultsCount})</span> : null}
          </button>
          <button
            type="button"
            onClick={() => handleNav('documents')}
            className={navLinkClass(currentPage === 'documents')}
          >
            {t.nav.documents}
          </button>
          <button
            type="button"
            onClick={() => handleNav('compare')}
            className={navLinkClass(currentPage === 'compare')}
          >
            {t.nav.compare}
            {compareCount > 0 ? <span className="ml-1 text-xs text-[#64748B] tabular-nums">({compareCount})</span> : null}
          </button>
          <button
            type="button"
            onClick={() => handleNav('assistant')}
            className={navLinkClass(currentPage === 'assistant')}
          >
            {t.nav.assistant}
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('profile')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#142D4E] hover:bg-[#1E3F6B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {t.nav.startAssessment}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#142D4E] hover:bg-[#F1F5F9] min-h-[44px] min-w-[44px]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Workspace utility strip (Language Switcher, Saved Schemes, Settings) */}
      <div className="bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-[#475569] min-w-0">
            <Globe className="w-3.5 h-3.5 text-[#64748B] shrink-0" aria-hidden="true" />
            <div role="group" aria-label="Language Switcher" className="inline-flex items-center bg-white border border-[#E2E8F0] rounded-md p-0.5">
              {(
                [
                  { code: 'en', label: 'English' },
                  { code: 'hi', label: 'हिन्दी' },
                  { code: 'bn', label: 'বাংলা' },
                ] as { code: Language; label: string }[]
              ).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onLanguageChange(item.code)}
                  className={`px-2 py-0.5 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === item.code
                      ? 'bg-[#142D4E] text-white'
                      : 'text-[#475569] hover:text-[#142D4E]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('saved')}
              className={`inline-flex items-center gap-1.5 font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                currentPage === 'saved' ? 'text-[#2563EB]' : 'text-[#475569] hover:text-[#142D4E]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.nav.saved}</span>
              <span className="tabular-nums text-[#64748B]">({savedCount})</span>
            </button>
            <span className="text-[#CBD5E1]" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => handleNav('settings')}
              className={`inline-flex items-center gap-1.5 font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                currentPage === 'settings' ? 'text-[#2563EB]' : 'text-[#475569] hover:text-[#142D4E]'
              }`}
            >
              <SettingsIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.nav.settings}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-white border-t border-[#E2E8F0] px-4 py-3 space-y-1"
        >
          {(
            [
              { page: 'landing', label: t.nav.discover },
              { page: 'profile', label: t.nav.startAssessment },
              { page: 'results', label: `${t.nav.results}${resultsCount > 0 ? ` (${resultsCount})` : ''}` },
              { page: 'documents', label: t.nav.documents },
              { page: 'compare', label: `${t.nav.compare}${compareCount > 0 ? ` (${compareCount})` : ''}` },
              { page: 'saved', label: `${t.nav.saved} (${savedCount})` },
              { page: 'assistant', label: t.nav.assistant },
              { page: 'settings', label: t.nav.settings },
            ] as { page: PageView; label: string }[]
          ).map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => handleNav(item.page)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px] ${
                currentPage === item.page
                  ? 'bg-[#EFF6FF] text-[#142D4E] font-semibold'
                  : 'text-[#334155] hover:bg-[#F8FAFC]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
};
