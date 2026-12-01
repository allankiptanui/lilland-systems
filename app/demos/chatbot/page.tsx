'use client';
import { useEffect, useRef, useState } from 'react';
import { Bot, Loader2, Send, User } from 'lucide-react';
import { businessConfigs, type BusinessSlug } from '@/lib/demo-config';
import { track } from '@/lib/events';

type Msg = { role: 'user' | 'bot'; text: string };

export default function ChatbotPage() {
  const [business, setBusiness] = useState<BusinessSlug>('salon');
  const [messages, setMessages] = useState<Msg[]>([{ role: 'bot', text: businessConfigs.salon.welcome }]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const cfg = businessConfigs[business];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  function switchBusiness(b: BusinessSlug) {
    setBusiness(b);
    setMessages([{ role: 'bot', text: businessConfigs[b].welcome }]);
  }

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;
    setMessages((m) => [...m, { role: 'user', text: trimmed }]);
    setInput('');
    setThinking(true);
    track({ demo: business, type: 'chat_message', meta: { len: trimmed.length, page: 'chatbot-demo' } });
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ business, messages: [...messages, { role: 'user', text: trimmed }] })
      });
      const data = await res.json();
      await new Promise((r) => setTimeout(r, 400));
      setMessages((m) => [...m, { role: 'bot', text: data.reply ?? 'Try again.' }]);
    } catch {
      setMessages((m) => [...m, { role: 'bot', text: `Connection issue — please WhatsApp ${cfg.phone}.` }]);
    } finally {
      setThinking(false);
    }
  }

  return (
    <main className="bg-bone pb-16">
      <section className="mx-auto max-w-content px-5 py-10 sm:px-6 md:py-14">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">AI Concierge · demo</p>
            <h1 className="mt-3 font-display text-display-lg text-savanna">One engine. Every business.</h1>
            <p className="mt-4 max-w-md text-base text-savanna/70">
              The same chatbot engine powers all three Lilland demos — grounded in each business&apos;s services, prices, hours, and FAQs. Try it with any of them below.
            </p>

            <div className="mt-6 space-y-2">
              {(['salon', 'restaurant', 'cleaning'] as const).map((b) => {
                const c = businessConfigs[b];
                const active = business === b;
                return (
                  <button
                    key={b}
                    onClick={() => switchBusiness(b)}
                    className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition ${active ? 'border-gold bg-gold/10' : 'border-savanna/15 hover:border-savanna/30'}`}
                  >
                    <div>
                      <p className="text-sm font-medium text-savanna">{c.name}</p>
                      <p className="text-xs text-savanna/60">{c.tagline}</p>
                    </div>
                    <span className="h-2 w-2 rounded-full" style={{ background: active ? '#E8B34A' : 'transparent', border: active ? 'none' : '1px solid currentColor' }} />
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-savanna/10 bg-surface/40 p-4 text-xs text-savanna/60">
              <p className="font-mono uppercase tracking-wider text-stone">Demo mode</p>
              <p className="mt-1">This chat uses keyword matching against each business&apos;s knowledge base — no LLM is called. In production, swap the provider in <code className="rounded bg-savanna/10 px-1">/api/chat</code> to OpenAI, Anthropic, or Gemini.</p>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="flex h-[70vh] flex-col overflow-hidden rounded-3xl border border-savanna/15 bg-surface/60 md:h-[600px]">
              <div className="flex items-center justify-between border-b border-savanna/10 bg-savanna px-4 py-3 text-bone">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-savanna"><Bot size={16} /></span>
                  <div>
                    <p className="text-sm font-medium">{cfg.name}</p>
                    <p className="text-[10px] uppercase tracking-wider text-bone/50">Demo mode · online</p>
                  </div>
                </div>
                <button onClick={() => setMessages([{ role: 'bot', text: cfg.welcome }])} className="rounded-full px-2 py-1 text-xs text-bone/60 hover:bg-bone/10">Reset</button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {messages.map((m, i) => (
                  <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {m.role === 'bot' && (
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold"><Bot size={14} /></span>
                    )}
                    <div className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                      m.role === 'user' ? 'rounded-br-sm bg-savanna text-bone' : 'rounded-bl-sm bg-surface text-savanna border border-savanna/10'
                    }`}>
                      {m.text}
                    </div>
                    {m.role === 'user' && (
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-savanna text-bone"><User size={14} /></span>
                    )}
                  </div>
                ))}
                {thinking && (
                  <div className="flex gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold/15 text-gold"><Bot size={14} /></span>
                    <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-savanna/10 bg-surface px-3.5 py-2.5">
                      <Loader2 size={12} className="animate-spin text-stone" />
                      <span className="text-xs text-stone">typing…</span>
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>

              <div className="border-t border-savanna/10 px-4 py-2">
                <div className="flex flex-wrap gap-1.5">
                  {cfg.suggestedQuestions.map((q) => (
                    <button key={q} onClick={() => send(q)} className="rounded-full border border-savanna/15 px-2.5 py-1 text-xs hover:border-gold hover:bg-gold/10">
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-2 border-t border-savanna/10 p-3">
                <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a message…" className="min-h-11 flex-1 rounded-full border border-savanna/15 bg-surface px-4 text-sm focus:border-gold focus:outline-none" />
                <button type="submit" disabled={!input.trim() || thinking} className="flex h-11 w-11 items-center justify-center rounded-full bg-savanna text-bone disabled:opacity-40" aria-label="Send">
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
