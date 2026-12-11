import { useEffect, useMemo, useState } from 'react';
import { AssistantView } from './components/AssistantView';
import { CompareView } from './components/CompareView';
import { DocumentAssistantView } from './components/DocumentAssistantView';
import { LandingPage } from './components/LandingPage';
import { Navbar, PageView } from './components/Navbar';
import { ProfileBuilder } from './components/ProfileBuilder';
import { DetailTabTarget, ResultsDashboard } from './components/ResultsDashboard';
import { SavedSchemesView } from './components/SavedSchemesView';
import { SchemeDetailsView } from './components/SchemeDetailsView';
import { SettingsView } from './components/SettingsView';
import { TRANSLATIONS } from './i18n/translations';
import {
  ChatMessage,
  DiscoveryResponse,
  DocumentChecklistStatus,
  EMPTY_PROFILE,
  Language,
  SchemeCategory,
  SchemeResult,
  UserProfile,
} from './types/scheme';

const SESSION_KEY = 'yojanamitra_session_v1';

interface SessionState {
  language: Language;
  profile: UserProfile;
  discovery: DiscoveryResponse | null;
  savedSchemes: SchemeResult[];
  compareSchemes: SchemeResult[];
  docStatuses: Record<string, DocumentChecklistStatus>;
  chatMessages: ChatMessage[];
}

function loadInitialSession(): SessionState {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        language: parsed.language === 'hi' || parsed.language === 'bn' ? parsed.language : 'en',
        profile: { ...EMPTY_PROFILE, ...(parsed.profile || {}) },
        discovery: parsed.discovery || null,
        savedSchemes: Array.isArray(parsed.savedSchemes) ? parsed.savedSchemes : [],
        compareSchemes: Array.isArray(parsed.compareSchemes) ? parsed.compareSchemes : [],
        docStatuses: parsed.docStatuses || {},
        chatMessages: Array.isArray(parsed.chatMessages) ? parsed.chatMessages : [],
      };
    }
  } catch {
    // Ignore malformed sessionStorage
  }
  return {
    language: 'en',
    profile: EMPTY_PROFILE,
    discovery: null,
    savedSchemes: [],
    compareSchemes: [],
    docStatuses: {},
    chatMessages: [],
  };
}

export default function App() {
  const [session, setSession] = useState<SessionState>(() => loadInitialSession());
  const [currentPage, setCurrentPage] = useState<PageView>('landing');
  const [selectedScheme, setSelectedScheme] = useState<SchemeResult | null>(null);
  const [detailInitialTab, setDetailInitialTab] = useState<DetailTabTarget>('overview');
  const [isLoading, setIsLoading] = useState(false);
  const [discoveryError, setDiscoveryError] = useState<string | null>(null);
  const [lastRequestParams, setLastRequestParams] = useState<{
    profile: UserProfile;
    query: string;
    focusCategory?: SchemeCategory;
  } | null>(null);

  const t = TRANSLATIONS[session.language];

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
      // Ignore quota errors in restricted browsers
    }
  }, [session]);

  useEffect(() => {
    document.documentElement.lang = session.language;
  }, [session.language]);

  const savedIds = useMemo(
    () => new Set(session.savedSchemes.map((s) => s.id)),
    [session.savedSchemes]
  );
  const compareIds = useMemo(
    () => new Set(session.compareSchemes.map((s) => s.id)),
    [session.compareSchemes]
  );

  // Schemes tracked in Document Assistant = union of saved schemes and current discovery results
  const documentTrackedSchemes = useMemo(() => {
    const map = new Map<string, SchemeResult>();
    for (const s of session.savedSchemes) map.set(s.id, s);
    for (const s of session.discovery?.results || []) {
      if (!map.has(s.id)) map.set(s.id, s);
    }
    return Array.from(map.values());
  }, [session.savedSchemes, session.discovery]);

  const runDiscovery = async (
    targetProfile: UserProfile,
    query: string,
    targetLanguage: Language,
    focusCategory?: SchemeCategory
  ) => {
    setIsLoading(true);
    setDiscoveryError(null);
    setLastRequestParams({ profile: targetProfile, query, focusCategory });
    setCurrentPage('results');

    try {
      const response = await fetch('/api/schemes/discover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: targetLanguage,
          query,
          focusCategory,
          profile: targetProfile,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Discovery request failed');
      }

      const discoveryResult = data as DiscoveryResponse;
      setSession((prev) => ({
        ...prev,
        profile: {
          ...targetProfile,
          ...discoveryResult.extracted_profile,
          // Keep user's explicit inputs when present
          state: targetProfile.state || discoveryResult.extracted_profile?.state || '',
          age: targetProfile.age ?? discoveryResult.extracted_profile?.age ?? null,
          annualIncomeInr:
            targetProfile.annualIncomeInr ??
            discoveryResult.extracted_profile?.annualIncomeInr ??
            null,
          occupation:
            targetProfile.occupation || discoveryResult.extracted_profile?.occupation || '',
          freeTextQuery: query || targetProfile.freeTextQuery,
        },
        discovery: discoveryResult,
      }));
    } catch (err: any) {
      setDiscoveryError(
        err instanceof Error
          ? err.message
          : 'Network error while verifying government schemes. Please retry.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleLanguageChange = (nextLang: Language) => {
    setSession((prev) => ({ ...prev, language: nextLang }));
    // If results are already displayed and the user switches language, keep profile & results intact;
    // optionally refresh results in the new language if desired, or keep current results smoothly.
  };

  const handleNaturalQuerySubmit = (query: string, focusCategory?: SchemeCategory) => {
    const updatedProfile: UserProfile = {
      ...session.profile,
      freeTextQuery: query,
    };
    setSession((prev) => ({ ...prev, profile: updatedProfile }));
    runDiscovery(updatedProfile, query, session.language, focusCategory);
  };

  const handleRunDemo = () => {
    const demoQuery =
      'I am 19 years old, studying B.Tech first year in West Bengal. My family annual income is approximately ₹2 lakh. Looking for scholarships and educational financial assistance.';
    const demoProfile: UserProfile = {
      ...EMPTY_PROFILE,
      age: 19,
      state: 'West Bengal',
      annualIncomeInr: 200000,
      annualIncomeRange: '1l_2.5l',
      occupation: 'student',
      currentCourse: 'B.Tech',
      yearOfStudy: '1st Year',
      assistanceNeed: 'Scholarships and educational financial assistance',
      freeTextQuery: demoQuery,
    };
    setSession((prev) => ({ ...prev, profile: demoProfile }));
    runDiscovery(demoProfile, demoQuery, session.language);
  };

  const handleProfileSubmit = (submittedProfile: UserProfile, query: string) => {
    setSession((prev) => ({ ...prev, profile: submittedProfile }));
    runDiscovery(submittedProfile, query, session.language);
  };

  const handleOpenScheme = (scheme: SchemeResult, initialTab: DetailTabTarget = 'overview') => {
    setSelectedScheme(scheme);
    setDetailInitialTab(initialTab);
    setCurrentPage('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = (scheme: SchemeResult) => {
    setSession((prev) => {
      const exists = prev.savedSchemes.some((s) => s.id === scheme.id);
      return {
        ...prev,
        savedSchemes: exists
          ? prev.savedSchemes.filter((s) => s.id !== scheme.id)
          : [...prev.savedSchemes, scheme],
      };
    });
  };

  const handleToggleCompare = (scheme: SchemeResult) => {
    setSession((prev) => {
      const exists = prev.compareSchemes.some((s) => s.id === scheme.id);
      if (exists) {
        return {
          ...prev,
          compareSchemes: prev.compareSchemes.filter((s) => s.id !== scheme.id),
        };
      }
      const capped = prev.compareSchemes.slice(0, 3);
      return {
        ...prev,
        compareSchemes: [...capped, scheme],
      };
    });
  };

  const handleUpdateDocStatus = (docKey: string, status: DocumentChecklistStatus) => {
    setSession((prev) => ({
      ...prev,
      docStatuses: { ...prev.docStatuses, [docKey]: status },
    }));
  };

  const handleClearSession = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setSelectedScheme(null);
    setDiscoveryError(null);
    setLastRequestParams(null);
    setSession((prev) => ({
      language: prev.language,
      profile: EMPTY_PROFILE,
      discovery: null,
      savedSchemes: [],
      compareSchemes: [],
      docStatuses: {},
      chatMessages: [],
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#172033]">
      <Navbar
        currentPage={currentPage}
        onNavigate={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0 });
        }}
        language={session.language}
        onLanguageChange={handleLanguageChange}
        t={t}
        savedCount={session.savedSchemes.length}
        compareCount={session.compareSchemes.length}
        resultsCount={session.discovery?.results.length || 0}
      />

      <main className="flex-1">
        {currentPage === 'landing' && (
          <LandingPage
            t={t}
            onNaturalQuerySubmit={handleNaturalQuerySubmit}
            onStartProfileBuilder={() => setCurrentPage('profile')}
            onRunDemo={handleRunDemo}
            isLoading={isLoading}
          />
        )}

        {currentPage === 'profile' && (
          <ProfileBuilder
            t={t}
            language={session.language}
            profile={session.profile}
            onChangeProfile={(updated) =>
              setSession((prev) => ({ ...prev, profile: updated }))
            }
            onSubmit={handleProfileSubmit}
            isLoading={isLoading}
          />
        )}

        {currentPage === 'results' && (
          <>
            {session.discovery && session.discovery.language !== session.language && !isLoading && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-xs text-[#1E3A8A]">
                  <span>
                    {session.language === 'hi'
                      ? 'इंटरफ़ेस भाषा बदल दी गई है। क्या आप योजना विवरण भी हिन्दी में अपडेट करना चाहते हैं?'
                      : session.language === 'bn'
                        ? 'ইন্টারফেসের ভাষা পরিবর্তন করা হয়েছে। আপনি কি প্রকল্পের বিবরণও বাংলায় আপডেট করতে চান?'
                        : 'Display language changed. Would you like to translate the current scheme recommendations into English as well?'}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      runDiscovery(
                        session.profile,
                        session.profile.freeTextQuery || lastRequestParams?.query || '',
                        session.language,
                        lastRequestParams?.focusCategory
                      )
                    }
                    className="px-3 py-1.5 font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md cursor-pointer whitespace-nowrap"
                  >
                    {session.language === 'hi'
                      ? 'हिन्दी में परिणाम अपडेट करें'
                      : session.language === 'bn'
                        ? 'বাংলায় ফলাফল আপডেট করুন'
                        : 'Update Results in English'}
                  </button>
                </div>
              </div>
            )}
            <ResultsDashboard
              t={t}
              discovery={session.discovery}
              isLoading={isLoading}
              error={discoveryError}
              onRetry={() => {
                if (lastRequestParams) {
                  runDiscovery(
                    lastRequestParams.profile,
                    lastRequestParams.query,
                    session.language,
                    lastRequestParams.focusCategory
                  );
                } else {
                  setCurrentPage('profile');
                }
              }}
              onEditProfile={() => setCurrentPage('profile')}
              onOpenScheme={handleOpenScheme}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              compareIds={compareIds}
              onToggleCompare={handleToggleCompare}
            />
          </>
        )}

        {currentPage === 'details' && (selectedScheme ? (
          <SchemeDetailsView
            scheme={selectedScheme}
            initialTab={detailInitialTab}
            language={session.language}
            t={t}
            onBack={() => setCurrentPage('results')}
            isSaved={savedIds.has(selectedScheme.id)}
            onToggleSave={handleToggleSave}
            isCompared={compareIds.has(selectedScheme.id)}
            onToggleCompare={handleToggleCompare}
            onOpenDocAssistant={() => setCurrentPage('documents')}
          />
        ) : (
          <ResultsDashboard
            t={t}
            discovery={session.discovery}
            isLoading={isLoading}
            error={discoveryError}
            onRetry={() => setCurrentPage('profile')}
            onEditProfile={() => setCurrentPage('profile')}
            onOpenScheme={handleOpenScheme}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
          />
        ))}

        {currentPage === 'documents' && (
          <DocumentAssistantView
            t={t}
            schemes={documentTrackedSchemes}
            docStatuses={session.docStatuses}
            onUpdateDocStatus={handleUpdateDocStatus}
            onGoDiscover={() => setCurrentPage('profile')}
          />
        )}

        {currentPage === 'compare' && (
          <CompareView
            t={t}
            schemes={session.compareSchemes}
            onRemove={(id) =>
              setSession((prev) => ({
                ...prev,
                compareSchemes: prev.compareSchemes.filter((s) => s.id !== id),
              }))
            }
            onOpenScheme={(s) => handleOpenScheme(s, 'overview')}
            onGoResults={() => setCurrentPage('results')}
          />
        )}

        {currentPage === 'saved' && (
          <SavedSchemesView
            t={t}
            savedSchemes={session.savedSchemes}
            onRemove={(id) =>
              setSession((prev) => ({
                ...prev,
                savedSchemes: prev.savedSchemes.filter((s) => s.id !== id),
              }))
            }
            onOpenScheme={(s) => handleOpenScheme(s, 'overview')}
            onGoResults={() => setCurrentPage('results')}
          />
        )}

        {currentPage === 'assistant' && (
          <AssistantView
            t={t}
            language={session.language}
            profile={session.profile}
            activeSchemes={session.discovery?.results || session.savedSchemes}
            messages={session.chatMessages}
            onMessagesChange={(msgs) =>
              setSession((prev) => ({ ...prev, chatMessages: msgs }))
            }
          />
        )}

        {currentPage === 'settings' && (
          <SettingsView
            t={t}
            language={session.language}
            onLanguageChange={handleLanguageChange}
            profile={session.profile}
            onClearSession={handleClearSession}
            onEditProfile={() => setCurrentPage('profile')}
          />
        )}
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="bg-white border-t border-[#E2E8F0] py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>
            <span className="font-semibold text-[#142D4E]">{t.brandName}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{t.tagline}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.myscheme.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#142D4E] underline"
            >
              myscheme.gov.in
            </a>
            <a
              href="https://www.india.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#142D4E] underline"
            >
              india.gov.in
            </a>
            <a
              href="https://www.wb.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#142D4E] underline"
            >
              wb.gov.in
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
