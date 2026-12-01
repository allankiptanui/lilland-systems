'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, Send, X, Loader2, Bot } from 'lucide-react';
import { businessConfigs, type BusinessSlug } from '@/lib/demo-config';
import { track } from '@/lib/events';

type Msg = { role: 'user' | 'bot'; text: string };

function detectBusiness(path: string): BusinessSlug {
  if (path.includes('/restaurant')) return 'restaurant';
  if (path.includes('/cleaning')) return 'cleaning';
  return 'salon';
}

export function ChatWidget() {
  const path = usePathname();
  const business = detectBusiness(path);
  const config = businessConfigs[business];
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const openedOnce = useRef(false);

  useEffect(() => {
    if (open && !openedOnce.current) {
      openedOnce.current = true;
      setMessages([{ role: 'bot', text: config.welcome }]);
      track({ demo: business, type: 'chat_open' });
    }
  }, [open, config.welcome, business]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;
    setMessages((m) => [...m, { role: 'user', text: trimmed }]);
    setInput('');
    setThinking(true);
    track({ demo: business, type: 'chat_message', meta: { len: trimmed.length } });

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ business, messages: [...messages, { role: 'user', text: trimmed }] })
      });
      const data = await res.json();
      await new Promise((r) => setTimeout(r, 400));
      setMessages((m) => [...m, { role: 'bot', text: data.reply ?? 'I\'m having trouble — please try WhatsApp.' }]);
    } catch {
      setMessages((m) => [...m, { role: 'bot', text: `Connection issue — please WhatsApp us on ${config.phone}.` }]);
    } finally {
      setThinking(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-savanna text-bone shadow-lg transition-transform hover:scale-105 active:scale-95 md:bottom-6 md:right-6"
          aria-label="Open chat"
        >
          <MessageCircle size={22} />
        </button>
      )}
      {open && (
        <div
          className="fixed inset-x-0 bottom-0 z-50 flex h-[85vh] flex-col overflow-hidden rounded-t-3xl border border-savanna/10 bg-bone shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:h-[600px] sm:w-[400px] sm:rounded-3xl"
          role="dialog"
        >
          <div className="flex items-center justify-between border-b border-savanna/10 bg-savanna px-4 py-3 text-bone">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-savanna">
                <Bot size={16} />
              </span>
              <div>
                <p className="text-sm font-medium">{config.name} assistant</p>
                <p className="text-[10px] uppercase tracking-wider text-bone/50">Demo mode · not a real AI</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-1.5 hover:bg-bone/10">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'rounded-br-sm bg-savanna text-bone'
                      : 'rounded-bl-sm bg-surface text-savanna'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {thinking && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-surface px-3.5 py-2.5">
                  <Loader2 size={12} className="animate-spin text-stone" />
                  <span className="text-xs text-stone">typing…</span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length <= 1 && (
            <div className="border-t border-savanna/5 px-4 py-2">
              <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-stone">Try asking</p>
              <div className="flex flex-wrap gap-1.5">
                {config.suggestedQuestions.slice(0, 3).map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="rounded-full border border-savanna/15 px-2.5 py-1 text-xs text-savanna/80 hover:border-gold hover:text-savanna"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="flex items-center gap-2 border-t border-savanna/10 p-3"
            style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question…"
              className="min-h-11 flex-1 rounded-full border border-savanna/15 bg-surface px-4 text-sm focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-savanna text-bone transition disabled:opacity-40"
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
