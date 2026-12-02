'use client';
import { useEffect, useState } from 'react';
import { Check, MapPin, Clock, Phone, Sparkles, Calculator } from 'lucide-react';
import { ChatWidget } from '@/components/chat-widget';
import { businessConfigs } from '@/lib/demo-config';
import { track, saveRecord } from '@/lib/events';
import {
  cleaningServices as services,
  propertyTypes,
  quote,
  type PropertyId,
  type Frequency
} from '@/lib/pricing';

const cfg = businessConfigs.cleaning;

export default function CleaningPage() {
  const [service, setService] = useState(services[0]);
  const [property, setProperty] = useState<PropertyId>('1br');
  const [frequency, setFrequency] = useState<Frequency>('once');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => { track({ demo: 'cleaning', type: 'view', meta: { page: 'home' } }); }, []);

  const prop = propertyTypes.find((p) => p.id === property)!;
  const estimate = quote(service, prop, frequency);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !phone || !location) return;
    saveRecord('cleaning:quotes', { service: service.name, property, frequency, estimate, name, phone, location, notes });
    track({ demo: 'cleaning', type: 'quote', meta: { service: service.name, estimate } });
    setDone(true);
  }

  function reset() {
    setDone(false); setName(''); setPhone(''); setLocation(''); setNotes('');
    setService(services[0]); setProperty('1br'); setFrequency('once');
  }

  return (
    <main className="bg-paper pb-24">
      <section className="border-b border-brand/15 bg-paper">
        <div className="mx-auto grid max-w-content gap-8 px-5 py-12 sm:px-6 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand">Lilland Cleaning Co. · Westlands</p>
            <h1 className="mt-4 font-display text-display-lg text-ink sm:text-display-xl">
              Clean spaces. <em className="italic text-brand">Clear mind.</em>
            </h1>
            <p className="mt-4 max-w-lg text-base text-ink/70 sm:text-lg">
              Homes, offices, and Airbnbs — cleaned properly, on schedule, by people who care.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="#quote"
                onClick={() => track({ demo: 'cleaning', type: 'quote_click' })}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper hover:bg-brand"
              >
                <Calculator size={16} /> Get instant quote
              </a>
              <a href={`https://wa.me/${cfg.whatsapp}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-sm font-medium text-ink hover:bg-ink hover:text-paper">
                <Phone size={16} /> WhatsApp
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/70">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> {cfg.address}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {cfg.hours}</span>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="space-y-2 rounded-3xl bg-surface/70 p-5">
              <div className="flex items-center gap-2"><Sparkles size={16} className="text-brand" /><span className="text-sm text-ink">Vetted, trained cleaners</span></div>
              <div className="flex items-center gap-2"><Sparkles size={16} className="text-brand" /><span className="text-sm text-ink">Satisfaction guarantee</span></div>
              <div className="flex items-center gap-2"><Sparkles size={16} className="text-brand" /><span className="text-sm text-ink">Same-week availability</span></div>
              <div className="flex items-center gap-2"><Sparkles size={16} className="text-brand" /><span className="text-sm text-ink">Eco-friendly products</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-14 sm:px-6 md:py-20">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand">Services</p>
        <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">What we clean.</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cfg.services.map((s) => (
            <div key={s.name} className="rounded-2xl border border-brand/15 bg-surface/60 p-5 transition hover:-translate-y-0.5 hover:border-brand/40">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-ink">{s.name}</h3>
                <span className="whitespace-nowrap font-mono text-sm text-brand">{s.price}</span>
              </div>
              <p className="mt-2 text-sm text-ink/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="quote" className="scroll-mt-20 border-t border-brand/15 bg-paper">
        <div className="mx-auto grid max-w-content gap-10 px-5 py-14 sm:px-6 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand">Instant estimate</p>
            <h2 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Get a quote in seconds.</h2>
            <p className="mt-3 text-sm text-ink/70">
              Pick a service, your property type, and how often. You&apos;ll see an estimate — we confirm the final price after a quick assessment.
            </p>
            <div className="mt-6 rounded-2xl border border-brand/20 bg-surface/70 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/60">Estimated</p>
              <p className="mt-2 font-display text-4xl text-ink">KES {estimate.toLocaleString()}</p>
              <p className="mt-1 text-xs text-ink/60">
                for {service.name} · {prop.label} · {frequency} cleaning
              </p>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="rounded-3xl border border-brand/15 bg-surface/70 p-5 sm:p-7">
              {done ? (
                <div className="text-center">
                  <Check size={36} className="mx-auto text-brand" />
                  <h3 className="mt-3 font-display text-2xl text-ink">Quote request received.</h3>
                  <p className="mt-2 text-sm text-ink/70">We&apos;ll confirm your final quote within a few hours.</p>
                  <p className="mt-1 text-xs text-ink/50">Demo — no real request sent.</p>
                  <button onClick={reset} className="mt-6 rounded-full border border-ink/20 px-5 py-2.5 text-sm text-ink hover:bg-ink hover:text-paper">Another</button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="svc" className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-ink/60">Service</label>
                      <select
                        id="svc"
                        value={service.id}
                        onChange={(e) => {
                          const s = services.find((x) => x.id === e.target.value)!;
                          setService(s);
                          if (!s.allowed.includes(property)) setProperty(s.allowed[0]);
                        }}
                        className="min-h-11 w-full rounded-xl border border-ink/15 bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none"
                      >
                        {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="prop" className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-ink/60">Property</label>
                      <select
                        id="prop"
                        value={property}
                        onChange={(e) => setProperty(e.target.value as PropertyId)}
                        className="min-h-11 w-full rounded-xl border border-ink/15 bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none"
                      >
                        {propertyTypes
                          .filter((p) => service.allowed.includes(p.id))
                          .map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-ink/60">Frequency</span>
                    <div className="grid grid-cols-3 gap-2">
                      {(['once', 'weekly', 'monthly'] as const).map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setFrequency(f)}
                          className={`min-h-10 rounded-full border text-xs capitalize ${frequency === f ? 'border-brand bg-brand text-white' : 'border-ink/15 text-ink'}`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input required aria-label="Your name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="min-h-11 rounded-xl border border-ink/15 bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none" />
                    <input required aria-label="Phone" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="min-h-11 rounded-xl border border-ink/15 bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none" />
                  </div>
                  <input required aria-label="Location or neighborhood" placeholder="Location / neighborhood" value={location} onChange={(e) => setLocation(e.target.value)} className="min-h-11 w-full rounded-xl border border-ink/15 bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none" />
                  <textarea rows={3} aria-label="Specific requirements" placeholder="Any specific requirements? (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-xl border border-ink/15 bg-surface px-3 py-2.5 text-sm text-ink focus:border-brand focus:outline-none" />
                  <button type="submit" className="min-h-12 w-full rounded-full bg-ink text-sm font-medium text-paper hover:bg-brand">Request quote</button>
                  <p className="text-center text-[10px] text-ink/50">Demo form — no real quote is sent. Final pricing requires business confirmation.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <ChatWidget />
    </main>
  );
}