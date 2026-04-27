import { useState, useRef, useEffect } from 'react';
import { Send, Phone } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import t from '../lib/translations';

interface Message {
  role: 'user' | 'model';
  parts: string;
}

export default function Ask() {
  const { lang } = useLang();
  const tr = t[lang];

  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', parts: tr.ask_welcome },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Reset welcome message when language changes
  useEffect(() => {
    setMessages([{ role: 'model', parts: t[lang].ask_welcome }]);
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
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages([
        ...next,
        {
          role: 'model',
          parts: res.ok
            ? data.reply
            : `⚠️ ${data.error || 'Something went wrong. Please try again.'}`,
        },
      ]);
    } catch {
      setMessages([
        ...next,
        { role: 'model', parts: '⚠️ Could not connect. Please check your internet connection.' },
      ]);
    } finally {
      setLoading(false);
    }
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
              <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold mr-2 flex-shrink-0 mt-1">
                H
              </div>
            )}
            <div
              className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-purple-600 text-white rounded-br-sm'
                  : 'bg-white border border-purple-100 text-gray-800 rounded-bl-sm shadow-sm'
              }`}
            >
              {msg.parts}
            </div>
          </div>
        ))}

        {/* Thinking indicator */}
        {loading && (
          <div className="flex justify-start items-end gap-2">
            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              H
            </div>
            <div className="bg-white border border-purple-100 rounded-2xl rounded-bl-sm px-5 py-3 shadow-sm">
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

      {/* Input */}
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
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
