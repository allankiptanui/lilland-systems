'use client';
import { useEffect, useState } from 'react';
import { Check, MapPin, Clock, Phone, Sparkles, Calculator } from 'lucide-react';
import { ChatWidget } from '@/components/chat-widget';
import { businessConfigs } from '@/lib/demo-config';
import { track, saveRecord } from '@/lib/events';

const cfg = businessConfigs.cleaning;

const services = [
  { id: 'regular', name: 'Regular Home Clean', base: 2500, perRoom: 700 },
  { id: 'deep', name: 'Deep Clean', base: 6500, perRoom: 1400 },
  { id: 'office', name: 'Office Clean', base: 4500, perRoom: 900 },
  { id: 'moveout', name: 'Move-In / Move-Out', base: 7500, perRoom: 1200 },
  { id: 'airbnb', name: 'Airbnb Turnover', base: 3000, perRoom: 500 },
  { id: 'carpet', name: 'Carpet & Upholstery', base: 3500, perRoom: 800 }
];

const propertyTypes = [
  { id: 'bedsitter', label: 'Bedsitter', mult: 0.7 },
  { id: '1br', label: '1 Bedroom', mult: 1 },
  { id: '2br', label: '2 Bedroom', mult: 1.4 },
  { id: '3br', label: '3 Bedroom', mult: 1.8 },
  { id: 'office-s', label: 'Small Office', mult: 1.2 },
  { id: 'office-l', label: 'Large Office', mult: 2.2 }
] as const;

export default function CleaningPage() {
  const [service, setService] = useState(services[0]);
  const [property, setProperty] = useState<typeof propertyTypes[number]['id']>('1br');
  const [frequency, setFrequency] = useState<'once' | 'weekly' | 'monthly'>('once');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => { track({ demo: 'cleaning', type: 'view', meta: { page: 'home' } }); }, []);

  const prop = propertyTypes.find((p) => p.id === property)!;
  let estimate = Math.round((service.base + (prop.mult - 1) * service.perRoom * 2) / 100) * 100;
  if (frequency === 'weekly') estimate = Math.round(estimate * 0.85 / 100) * 100;
  if (frequency === 'monthly') estimate = Math.round(estimate * 0.92 / 100) * 100;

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
    <main className="bg-bone pb-24">
      <section className="border-b border-[#0E7490]/15 bg-[#E6F4F7]">
        <div className="mx-auto grid max-w-content gap-8 px-5 py-12 sm:px-6 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0E7490]">Lilland Cleaning Co. · Westlands</p>
            <h1 className="mt-4 font-display text-display-lg text-[#0B2E36] sm:text-display-xl">
              Clean spaces. <em className="italic text-[#0E7490]">Clear mind.</em>
            </h1>
            <p className="mt-4 max-w-lg text-base text-[#0B2E36]/70 sm:text-lg">
              Homes, offices, and Airbnbs — cleaned properly, on schedule, by people who care.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href="#quote" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0B2E36] px-5 py-3 text-sm font-medium text-[#E6F4F7] hover:bg-[#0E7490]">
                <Calculator size={16} /> Get instant quote
              </a>
              <a href={`https://wa.me/${cfg.whatsapp}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#0B2E36]/20 px-5 py-3 text-sm font-medium text-[#0B2E36] hover:bg-[#0B2E36] hover:text-[#E6F4F7]">
                <Phone size={16} /> WhatsApp
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#0B2E36]/70">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> {cfg.address}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {cfg.hours}</span>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="space-y-2 rounded-3xl bg-white/70 p-5">
              <div className="flex items-center gap-2"><Sparkles size={16} className="text-[#0E7490]" /><span className="text-sm">Vetted, trained cleaners</span></div>
              <div className="flex items-center gap-2"><Sparkles size={16} className="text-[#0E7490]" /><span className="text-sm">Satisfaction guarantee</span></div>
              <div className="flex items-center gap-2"><Sparkles size={16} className="text-[#0E7490]" /><span className="text-sm">Same-week availability</span></div>
              <div className="flex items-center gap-2"><Sparkles size={16} className="text-[#0E7490]" /><span className="text-sm">Eco-friendly products</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-14 sm:px-6 md:py-20">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0E7490]">Services</p>
        <h2 className="mt-2 font-display text-3xl text-[#0B2E36] sm:text-4xl">What we clean.</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cfg.services.map((s) => (
            <div key={s.name} className="rounded-2xl border border-[#0E7490]/15 bg-white/60 p-5 transition hover:-translate-y-0.5 hover:border-[#0E7490]/40">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-[#0B2E36]">{s.name}</h3>
                <span className="whitespace-nowrap font-mono text-sm text-[#0E7490]">{s.price}</span>
              </div>
              <p className="mt-2 text-sm text-[#0B2E36]/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="quote" className="scroll-mt-20 border-t border-[#0E7490]/15 bg-[#E6F4F7]/60">
        <div className="mx-auto grid max-w-content gap-10 px-5 py-14 sm:px-6 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0E7490]">Instant estimate</p>
            <h2 className="mt-2 font-display text-3xl text-[#0B2E36] sm:text-4xl">Get a quote in seconds.</h2>
            <p className="mt-3 text-sm text-[#0B2E36]/70">
              Pick a service, your property type, and how often. You&apos;ll see an estimate — we confirm the final price after a quick assessment.
            </p>
            <div className="mt-6 rounded-2xl border border-[#0E7490]/20 bg-white/70 p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0B2E36]/60">Estimated</p>
              <p className="mt-2 font-display text-4xl text-[#0B2E36]">KES {estimate.toLocaleString()}</p>
              <p className="mt-1 text-xs text-[#0B2E36]/60">
                for {service.name} · {prop.label} · {frequency} cleaning
              </p>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="rounded-3xl border border-[#0E7490]/15 bg-white/70 p-5 sm:p-7">
              {done ? (
                <div className="text-center">
                  <Check size={36} className="mx-auto text-[#0E7490]" />
                  <h3 className="mt-3 font-display text-2xl text-[#0B2E36]">Quote request received.</h3>
                  <p className="mt-2 text-sm text-[#0B2E36]/70">We&apos;ll confirm your final quote within a few hours.</p>
                  <p className="mt-1 text-xs text-[#0B2E36]/50">Demo — no real request sent.</p>
                  <button onClick={reset} className="mt-6 rounded-full border border-[#0B2E36]/20 px-5 py-2.5 text-sm hover:bg-[#0B2E36] hover:text-[#E6F4F7]">Another</button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#0B2E36]/60">Service</label>
                      <select value={service.id} onChange={(e) => setService(services.find((s) => s.id === e.target.value)!)} className="min-h-11 w-full rounded-xl border border-[#0B2E36]/15 bg-white px-3 text-sm focus:border-[#0E7490] focus:outline-none">
                        {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#0B2E36]/60">Property</label>
                      <select value={property} onChange={(e) => setProperty(e.target.value as typeof property)} className="min-h-11 w-full rounded-xl border border-[#0B2E36]/15 bg-white px-3 text-sm focus:border-[#0E7490] focus:outline-none">
                        {propertyTypes.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#0B2E36]/60">Frequency</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['once', 'weekly', 'monthly'] as const).map((f) => (
                        <button key={f} type="button" onClick={() => setFrequency(f)} className={`min-h-10 rounded-full border text-xs capitalize ${frequency === f ? 'border-[#0E7490] bg-[#0E7490] text-white' : 'border-[#0B2E36]/15'}`}>{f}</button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="min-h-11 rounded-xl border border-[#0B2E36]/15 bg-white px-3 text-sm focus:border-[#0E7490] focus:outline-none" />
                    <input required placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="min-h-11 rounded-xl border border-[#0B2E36]/15 bg-white px-3 text-sm focus:border-[#0E7490] focus:outline-none" />
                  </div>
                  <input required placeholder="Location / neighborhood" value={location} onChange={(e) => setLocation(e.target.value)} className="min-h-11 w-full rounded-xl border border-[#0B2E36]/15 bg-white px-3 text-sm focus:border-[#0E7490] focus:outline-none" />
                  <textarea rows={3} placeholder="Any specific requirements? (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-xl border border-[#0B2E36]/15 bg-white px-3 py-2.5 text-sm focus:border-[#0E7490] focus:outline-none" />
                  <button type="submit" className="min-h-12 w-full rounded-full bg-[#0B2E36] text-sm font-medium text-[#E6F4F7] hover:bg-[#0E7490]">Request quote</button>
                  <p className="text-center text-[10px] text-[#0B2E36]/50">Demo form — no real quote is sent. Final pricing requires business confirmation.</p>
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
