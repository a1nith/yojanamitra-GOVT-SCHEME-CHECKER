import React, { useState } from 'react';
import { AlertTriangle, ExternalLink, Lock, Send, ShieldCheck } from 'lucide-react';
import { TranslationDictionary } from '../i18n/translations';
import { ChatMessage, Language, SchemeResult, UserProfile } from '../types/scheme';
import { containsSensitiveIdentifier, sanitizeExternalUrl } from '../utils/clientValidation';

interface AssistantViewProps {
  t: TranslationDictionary;
  language: Language;
  profile: UserProfile;
  activeSchemes: SchemeResult[];
  messages: ChatMessage[];
  onMessagesChange: (messages: ChatMessage[]) => void;
}

export const AssistantView: React.FC<AssistantViewProps> = ({
  t,
  language,
  profile,
  activeSchemes,
  messages,
  onMessagesChange,
}) => {
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sensitiveDetected = containsSensitiveIdentifier(input);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isSending) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    const nextHistory = [...messages, userMsg];
    onMessagesChange(nextHistory);
    setInput('');
    setIsSending(true);

    try {
      const response = await fetch('/api/schemes/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          message: trimmed,
          history: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          profile,
          activeSchemes,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response');
      }

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toISOString(),
        sources: data.sources || [],
        grounding_available: Boolean(data.grounding_available),
      };
      onMessagesChange([...nextHistory, assistantMsg]);
    } catch (err: any) {
      setError(err instanceof Error ? err.message : 'Unable to connect to assistant.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#142D4E] tracking-tight">
          {t.assistant.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569]">{t.assistant.subtitle}</p>
      </div>

      <div className="flex items-center gap-2 p-3 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-xs text-[#1E3A8A]">
        <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{t.assistant.privacyReminder}</span>
      </div>

      {/* Conversation Thread */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4 min-h-[320px] max-h-[520px] overflow-y-auto">
        {messages.length === 0 ? (
          <div className="space-y-4 py-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
              {t.assistant.suggestedLabel}
            </p>
            <div className="flex flex-col items-start gap-2">
              {t.assistant.suggestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="text-left px-3.5 py-2.5 text-sm text-[#142D4E] bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#BFDBFE] rounded-lg transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-[#142D4E] text-white'
                    : 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#172033]'
                }`}
              >
                {msg.content}
              </div>
              {msg.role === 'assistant' && msg.sources && msg.sources.length > 0 && (
                <div className="mt-2 space-y-1 max-w-[85%]">
                  <span className="text-[11px] font-semibold text-[#15803D] inline-flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                    <span>{t.assistant.groundingTag}:</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {msg.sources.slice(0, 3).map((src, idx) => {
                      const safeUrl = sanitizeExternalUrl(src.url);
                      const href = safeUrl || src.url;
                      return (
                        <a
                          key={idx}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[#2563EB] hover:underline"
                        >
                          <span>{src.title}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))
        )}

        {isSending && (
          <div className="text-xs text-[#64748B] animate-pulse">
            Verifying official details...
          </div>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#B91C1C]"
        >
          {error}
        </div>
      )}

      {sensitiveDetected && (
        <div
          role="alert"
          className="flex items-start gap-2 p-3 rounded-lg bg-[#FFFBEB] border border-[#FDE68A] text-xs text-[#92400E]"
        >
          <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.assistant.privacyReminder}</span>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.assistant.inputPlaceholder}
          aria-label={t.assistant.inputPlaceholder}
          className="flex-1 px-4 py-3 text-sm bg-white border border-[#CBD5E1] rounded-lg focus:outline-none focus:border-[#2563EB] min-h-[44px]"
        />
        <button
          type="submit"
          disabled={isSending || !input.trim()}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{t.assistant.sendButton}</span>
        </button>
      </form>
    </div>
  );
};
