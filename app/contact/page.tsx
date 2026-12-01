'use client';
import { useState, type FormEvent } from 'react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { site } from '@/lib/site';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', business: '', service: '', message: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault(); setLoading(true); setError('');
  try {
    const res = await fetch('/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
    });
    if (!res.ok) throw new Error();
    setSent(true);
  } catch { setError('Could not send. Please WhatsApp us instead.'); }
  finally { setLoading(false); }
  }

  return (
    <>
      <SiteHeader />
      <main className="container-content py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <p className="eyebrow">Contact</p>
            <h1 className="mt-4 font-display text-display-lg md:text-display-xl">
              Let's talk about your business.
            </h1>
            <p className="mt-5 text-savanna/70">
              Tell us what you need. We'll reply within one business day with a free mockup or a scoping call.
            </p>
            <div className="mt-8 space-y-4 text-sm">
              <p>
                <span className="font-mono text-[10px] uppercase tracking-widest text-stone">Email</span><br />
                <a href={`mailto:${site.email}`} className="text-savanna hover:text-gold">{site.email}</a>
              </p>
              <p>
                <span className="font-mono text-[10px] uppercase tracking-widest text-stone">WhatsApp</span><br />
                <a href={`https://wa.me/${site.whatsapp}`} className="text-savanna hover:text-gold">+{site.whatsapp}</a>
              </p>
              <p>
                <span className="font-mono text-[10px] uppercase tracking-widest text-stone">Location</span><br />
                {site.location}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-savanna/10 bg-surface/50 p-6 md:p-8">
            {sent ? (
              <div className="text-center">
                <h2 className="font-display text-2xl font-semibold">Thanks — message received.</h2>
                <p className="mt-3 text-sm text-savanna/60">
                  This is a demo confirmation. In production, your message would reach {site.email} and you'd get a reply within one business day.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', email: '', business: '', service: '', message: '' });
                  }}
                  className="btn-secondary mt-6"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                {([
                  ['name', 'Your name', 'text', true],
                  ['email', 'Email address', 'email', true],
                  ['business', 'Business name', 'text', false]
                ] as const).map(([key, label, type, req]) => (
                  <div key={key}>
                    <label className="eyebrow" htmlFor={key}>{label}</label>
                    <input
                      id={key}
                      required={req}
                      type={type}
                      value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className="mt-1 min-h-11 w-full rounded-xl border border-savanna/20 bg-bone/60 px-4 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                    />
                  </div>
                ))}
                <div>
                  <label className="eyebrow" htmlFor="service">Service interested in</label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="mt-1 min-h-11 w-full rounded-xl border border-savanna/20 bg-bone/60 px-4 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                  >
                    <option value="">Select…</option>
                    <option>Website</option>
                    <option>AI Chatbot</option>
                    <option>Analytics</option>
                    <option>Automation</option>
                    <option>Marketing / SEO</option>
                  </select>
                </div>
                <div>
                  <label className="eyebrow" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-savanna/20 bg-bone/60 px-4 py-2.5 text-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                  />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? 'Sending…' : 'Send message'}</button>
{error && <p role="alert" className="text-center text-xs text-red-600">{error}</p>}
                <p className="text-center text-[10px] text-stone">Demo form — no data is stored or sent.</p>
              </form>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
