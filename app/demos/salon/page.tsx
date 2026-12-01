'use client';
import { useEffect, useMemo, useState } from 'react';
import { Calendar, Check, Clock, MapPin, Phone, Scissors, Sparkles, User } from 'lucide-react';
import { ChatWidget } from '@/components/chat-widget';
import { businessConfigs } from '@/lib/demo-config';
import { track, saveRecord } from '@/lib/events';

const cfg = businessConfigs.salon;

const stylists = [
  { name: 'Any available', role: 'First available stylist', specialty: 'Flexible' },
  { name: 'Faith', role: 'Senior stylist', specialty: 'Braiding & treatments' },
  { name: 'Brian', role: 'Barber', specialty: 'Fades & beard sculpting' },
  { name: 'Wanjiru', role: 'Stylist', specialty: 'Natural hair & color' }
];

const times = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

export default function SalonPage() {
  const [service, setService] = useState(cfg.services[0].name);
  const [stylist, setStylist] = useState(stylists[0].name);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => { track({ demo: 'salon', type: 'view', meta: { page: 'home' } }); }, []);

  const minDate = useMemo(() => {
    const d = new Date(); d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!date || !time || !name || !phone) return;
    const booking = { service, stylist, date, time, name, phone };
    saveRecord('salon:bookings', booking);
    track({ demo: 'salon', type: 'booking', meta: { service, stylist, time } });
    setDone(true);
  }

  function reset() {
    setService(cfg.services[0].name); setStylist(stylists[0].name);
    setDate(''); setTime(''); setName(''); setPhone(''); setDone(false);
  }

  return (
    <main className="bg-bone pb-24">
      <section className="relative overflow-hidden border-b border-[#8B5E3C]/15 bg-[#F6EFE7]">
        <div className="mx-auto grid max-w-content gap-8 px-5 py-12 sm:px-6 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8B5E3C]">Lilland Salon · Nairobi CBD</p>
            <h1 className="mt-4 font-display text-display-lg text-[#2B1D14] sm:text-display-xl">
              Sharp cuts. <em className="italic text-[#8B5E3C]">Soft finishes.</em>
            </h1>
            <p className="mt-4 max-w-lg text-base text-[#2B1D14]/70 sm:text-lg">
              A premium salon and barbershop on Kimathi Street. Book your stylist, pick a slot, and we&apos;ll have the chair ready.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href="#book" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2B1D14] px-5 py-3 text-sm font-medium text-[#F6EFE7] hover:bg-[#8B5E3C]">
                <Calendar size={16} /> Book now
              </a>
              <a href={`https://wa.me/${cfg.whatsapp}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#2B1D14]/20 px-5 py-3 text-sm font-medium text-[#2B1D14] hover:bg-[#2B1D14] hover:text-[#F6EFE7]">
                <Phone size={16} /> WhatsApp
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#2B1D14]/70">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> {cfg.address}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {cfg.hours}</span>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {['#8B5E3C', '#C09571', '#2B1D14', '#E5D5C3'].map((c, i) => (
                <div key={i} className="flex aspect-square items-end justify-between rounded-2xl p-4" style={{ background: c }}>
                  <Scissors size={18} className="text-white/60" />
                  <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: i === 2 || i === 0 ? '#F6EFE7' : '#2B1D14' }}>
                    gallery
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-14 sm:px-6 md:py-20">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8B5E3C]">Services</p>
        <h2 className="mt-2 font-display text-3xl text-[#2B1D14] sm:text-4xl">The full menu.</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cfg.services.map((s) => (
            <div key={s.name} className="rounded-2xl border border-[#8B5E3C]/15 bg-white/60 p-5 transition hover:-translate-y-0.5 hover:border-[#8B5E3C]/40">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-[#2B1D14]">{s.name}</h3>
                <span className="whitespace-nowrap font-mono text-sm text-[#8B5E3C]">{s.price}</span>
              </div>
              <p className="mt-2 text-sm text-[#2B1D14]/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#8B5E3C]/15 bg-[#F6EFE7]/60">
        <div className="mx-auto max-w-content px-5 py-14 sm:px-6 md:py-20">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8B5E3C]">Team</p>
          <h2 className="mt-2 font-display text-3xl text-[#2B1D14] sm:text-4xl">Pick your stylist.</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {stylists.map((s) => (
              <div key={s.name} className="rounded-2xl border border-[#8B5E3C]/15 bg-white/60 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8B5E3C]/10 text-[#8B5E3C]">
                  <User size={18} />
                </div>
                <p className="mt-3 font-display text-lg font-semibold text-[#2B1D14]">{s.name}</p>
                <p className="text-xs text-[#2B1D14]/60">{s.role}</p>
                <p className="mt-2 inline-flex items-center gap-1 text-xs text-[#8B5E3C]"><Sparkles size={12} /> {s.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book" className="scroll-mt-20 border-t border-[#8B5E3C]/15">
        <div className="mx-auto max-w-content px-5 py-14 sm:px-6 md:py-20">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8B5E3C]">Book</p>
              <h2 className="mt-2 font-display text-3xl text-[#2B1D14] sm:text-4xl">Reserve your chair.</h2>
              <p className="mt-3 text-sm text-[#2B1D14]/70">Pick a service, choose a stylist, and confirm your slot. We&apos;ll send a WhatsApp confirmation.</p>
              <div className="mt-6 space-y-2 text-sm text-[#2B1D14]/70">
                <p className="inline-flex items-center gap-2"><Phone size={14} /> {cfg.phone}</p>
                <p className="inline-flex items-center gap-2"><MapPin size={14} /> {cfg.address}</p>
                <p className="inline-flex items-center gap-2"><Clock size={14} /> {cfg.hours}</p>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="rounded-3xl border border-[#8B5E3C]/15 bg-white/70 p-5 sm:p-7">
                {done ? (
                  <div className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#8B5E3C]/15 text-[#8B5E3C]">
                      <Check size={26} />
                    </div>
                    <h3 className="mt-4 font-display text-2xl text-[#2B1D14]">Booking confirmed.</h3>
                    <p className="mt-2 text-sm text-[#2B1D14]/70">
                      {service} with {stylist} on {date} at {time}.
                    </p>
                    <p className="mt-1 text-xs text-[#2B1D14]/50">Demo confirmation — no real booking was made.</p>
                    <button onClick={reset} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#2B1D14]/20 px-5 py-2.5 text-sm font-medium text-[#2B1D14] hover:bg-[#2B1D14] hover:text-[#F6EFE7]">
                      Book another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-4">
                    <div>
                      <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#2B1D14]/60">Service</label>
                      <select value={service} onChange={(e) => setService(e.target.value)} className="min-h-11 w-full rounded-xl border border-[#2B1D14]/15 bg-white px-3 text-sm focus:border-[#8B5E3C] focus:outline-none">
                        {cfg.services.map((s) => <option key={s.name}>{s.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#2B1D14]/60">Stylist</label>
                      <select value={stylist} onChange={(e) => setStylist(e.target.value)} className="min-h-11 w-full rounded-xl border border-[#2B1D14]/15 bg-white px-3 text-sm focus:border-[#8B5E3C] focus:outline-none">
                        {stylists.map((s) => <option key={s.name}>{s.name}</option>)}
                      </select>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#2B1D14]/60">Date</label>
                        <input type="date" min={minDate} value={date} onChange={(e) => setDate(e.target.value)} required className="min-h-11 w-full rounded-xl border border-[#2B1D14]/15 bg-white px-3 text-sm focus:border-[#8B5E3C] focus:outline-none" />
                      </div>
                      <div>
                        <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#2B1D14]/60">Time</label>
                        <select value={time} onChange={(e) => setTime(e.target.value)} required className="min-h-11 w-full rounded-xl border border-[#2B1D14]/15 bg-white px-3 text-sm focus:border-[#8B5E3C] focus:outline-none">
                          <option value="">Select…</option>
                          {times.map((t) => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#2B1D14]/60">Your name</label>
                        <input value={name} onChange={(e) => setName(e.target.value)} required className="min-h-11 w-full rounded-xl border border-[#2B1D14]/15 bg-white px-3 text-sm focus:border-[#8B5E3C] focus:outline-none" />
                      </div>
                      <div>
                        <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#2B1D14]/60">Phone</label>
                        <input value={phone} onChange={(e) => setPhone(e.target.value)} required className="min-h-11 w-full rounded-xl border border-[#2B1D14]/15 bg-white px-3 text-sm focus:border-[#8B5E3C] focus:outline-none" />
                      </div>
                    </div>
                    <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#2B1D14] text-sm font-medium text-[#F6EFE7] hover:bg-[#8B5E3C]">
                      Confirm booking
                    </button>
                    <p className="text-center text-[10px] text-[#2B1D14]/50">Demo booking — no real reservation is made.</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ChatWidget />
    </main>
  );
}
