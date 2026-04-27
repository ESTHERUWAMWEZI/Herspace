import { useState, useRef, useEffect } from 'react';
import { Send, Phone, RefreshCw } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import t from '../lib/translations';

interface Message {
  role: 'user' | 'model';
  parts: string;
  isError?: boolean;
}

export default function Ask() {
  const { lang } = useLang();
  const tr = t[lang];

  const welcomeMsg = (): Message => ({ role: 'model', parts: t[lang].ask_welcome });

  const [messages, setMessages] = useState<Message[]>([welcomeMsg()]);
  const [input, setInput]       = useState('');
  const [loading, setLoading]   = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef  = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Reset welcome message on language change
  useEffect(() => {
    setMessages([welcomeMsg()]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const next: Message[] = [...messages, { role: 'user', parts: text }];
    setMessages(next);
    setInput('');
    setLoading(true);
    inputRef.current?.focus();

    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          // Only send role + parts to backend (strip isError flag)
          messages: next.map(m => ({ role: m.role, parts: m.parts })),
        }),
      });

      const data = await res.json();

      if (res.ok && data.reply) {
        setMessages([...next, { role: 'model', parts: data.reply }]);
      } else {
        setMessages([...next, {
          role: 'model',
          parts: data.error || 'Something went wrong. Please try again.',
          isError: true,
        }]);
      }
    } catch {
      setMessages([...next, {
        role: 'model',
        parts: lang === 'en'
          ? 'Could not reach the server. Make sure the app is running with "npm run dev".'
          : 'Ntashobora gutumanahana na seriveri. Ireba neza ko porogaramu irimo gukora na "npm run dev".',
        isError: true,
      }]);
    } finally {
      setLoading(false);
    }
  };

  const retryLast = () => {
    // Remove the last error message and re-send the user message before it
    const withoutError = messages.filter((_, i) => i < messages.length - 1);
    const lastUser = [...withoutError].reverse().find(m => m.role === 'user');
    if (!lastUser) return;
    setMessages(withoutError);
    setInput(lastUser.parts);
  };

  return (
    <div
      className="max-w-2xl mx-auto px-4 py-6 flex flex-col"
      style={{ height: 'calc(100dvh - 130px)' }}
    >
      {/* Header */}
      <div className="mb-3">
        <h1 className="text-2xl font-bold text-purple-900">{tr.ask_title}</h1>
        <p className="text-gray-500 text-sm mt-0.5">{tr.ask_subtitle}</p>
      </div>

      {/* Emergency banner */}
      <a
        href="tel:3512"
        className="bg-red-50 border border-red-200 rounded-xl px-4 py-2 flex items-center gap-2 mb-3 text-sm text-red-700 hover:bg-red-100 transition-colors"
      >
        <Phone size={14} className="flex-shrink-0" />
        {tr.ask_emergency}
      </a>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'model' && (
              <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 mt-1 select-none">
                H
              </div>
            )}
            <div className="flex flex-col gap-1 max-w-[82%]">
              <div
                className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-purple-600 text-white rounded-br-sm'
                    : msg.isError
                      ? 'bg-red-50 border border-red-200 text-red-700 rounded-bl-sm'
                      : 'bg-white border border-purple-100 text-gray-800 rounded-bl-sm shadow-sm'
                }`}
              >
                {msg.isError && <span className="mr-1">⚠️</span>}
                {msg.parts}
              </div>
              {/* Retry button on error messages */}
              {msg.isError && i === messages.length - 1 && (
                <button
                  onClick={retryLast}
                  className="flex items-center gap-1.5 text-xs text-purple-600 hover:text-purple-800 transition-colors ml-1"
                >
                  <RefreshCw size={12} />
                  {lang === 'en' ? 'Try again' : 'Ongera ugerageze'}
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Thinking animation */}
        {loading && (
          <div className="flex justify-start items-end gap-2">
            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 select-none">
              H
            </div>
            <div className="bg-white border border-purple-100 rounded-2xl rounded-bl-sm px-5 py-3.5 shadow-sm">
              <div className="flex gap-1.5 items-center">
                <span className="dot-1 w-2.5 h-2.5 rounded-full bg-purple-400 inline-block" />
                <span className="dot-2 w-2.5 h-2.5 rounded-full bg-purple-400 inline-block" />
                <span className="dot-3 w-2.5 h-2.5 rounded-full bg-purple-400 inline-block" />
                <span className="text-xs text-purple-400 ml-1">{tr.ask_thinking}</span>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input row */}
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
          placeholder={tr.ask_placeholder}
          disabled={loading}
          className="flex-1 border border-purple-200 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white disabled:bg-gray-50 transition-all"
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          className="bg-purple-600 text-white p-3.5 rounded-full hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors active:scale-95"
          aria-label={tr.ask_send}
        >
          {loading
            ? <RefreshCw size={18} className="animate-spin" />
            : <Send size={18} />}
        </button>
      </div>
    </div>
  );
}
