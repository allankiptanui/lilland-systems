import Link from 'next/link';
import { Check } from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export const metadata = { title: 'Pricing — Lilland Systems' };

const oneTime = [
  {
    name: 'Starter Website',
    price: 'KES 8,700',
    desc: 'One-page landing site with WhatsApp button, contact form, and mobile-first design.',
    features: ['Single page', 'Mobile responsive', 'WhatsApp CTA', 'Basic SEO', '6 months hosting included']
  },
  {
    name: 'Business Website',
    price: 'KES 25,000',
    desc: '4–8 page site with services, gallery, and booking or inquiry forms.',
    features: ['4–8 pages', 'Booking/inquiry form', 'Google Maps', 'Gallery', '60 days support'],
    featured: true
  },
  {
    name: 'Premium Website',
    price: 'KES 45,000',
    desc: 'Booking or ordering system with M-Pesa integration and analytics.',
    features: ['Booking/ordering', 'M-Pesa integration', 'Analytics dashboard', 'SEO foundations', '90 days support']
  }
];

const recurring = [
  { name: 'Hosting + Care', price: 'KES 2,900/yr', desc: 'Hosting, SSL, backups, and minor content updates.' },
  { name: 'Custom Domain', price: 'KES 1,800/yr', desc: 'Your own .co.ke or .com domain.' },
  { name: 'AI Chatbot', price: 'KES 15,000 + KES 1,500/mo', desc: 'Configurable chatbot with lead capture and escalation.' },
  { name: 'Analytics Add-on', price: 'KES 10,000 + KES 1,000/mo', desc: 'Dashboard with revenue, bookings, and customer insights.' },
  { name: 'Automation Setup', price: 'From KES 12,000', desc: 'Booking confirmations, reminders, and invoice automation.' },
  { name: 'Monthly Maintenance', price: 'KES 3,500/mo', desc: 'Updates, security, backups, and monthly reporting.' }
];

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main className="container-content py-14 md:py-20">
        <p className="eyebrow">Pricing</p>
        <h1 className="mt-4 max-w-3xl font-display text-display-lg md:text-display-xl">
          Transparent, realistic pricing.
        </h1>
        <p className="mt-5 max-w-2xl text-base text-savanna/70 sm:text-lg">
          One-time build costs and recurring costs are separated so you know exactly what you&apos;re paying for.. All prices are indicative and confirmed after a scoping call.
        </p>

        <section className="mt-12 md:mt-16">
          <h2 className="font-display text-2xl font-semibold">One-time build packages</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-6">
            {oneTime.map((p) => (
              <div
                key={p.name}
                className={`rounded-3xl border p-6 md:p-8 ${p.featured ? 'border-gold bg-gold/5' : 'border-savanna/10 bg-surface/40'}`}
              >
                {p.featured && <span className="demo-tag mb-4">Most popular</span>}
                <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 font-display text-3xl font-semibold text-savanna">{p.price}</p>
                <p className="mt-2 text-sm text-savanna/60">{p.desc}</p>
                <ul className="mt-6 space-y-2 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check size={14} className="mt-0.5 shrink-0 text-forest" />{f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-primary mt-6 w-full">Get started</Link>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 md:mt-20">
          <h2 className="font-display text-2xl font-semibold">Recurring and add-on services</h2>
          <div className="mt-8 divide-y divide-savanna/10 border-y border-savanna/10">
            {recurring.map((r) => (
              <div key={r.name} className="grid gap-1 py-5 md:grid-cols-12 md:items-center md:gap-2">
                <div className="md:col-span-4"><h3 className="font-medium">{r.name}</h3></div>
                <div className="md:col-span-3"><p className="font-mono text-sm text-gold">{r.price}</p></div>
                <div className="md:col-span-5"><p className="text-sm text-savanna/60">{r.desc}</p></div>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-10 text-xs text-stone">
          Prices in Kenyan Shillings. Final quotes depend on scope, integrations, and content requirements. Hosting and domain are billed annually and are separate from build costs.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
