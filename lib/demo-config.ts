export type BusinessSlug = 'salon' | 'restaurant' | 'cleaning';

export type BusinessConfig = {
  slug: BusinessSlug;
  name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  address: string;
  hours: string;
  accent: string;
  welcome: string;
  suggestedQuestions: string[];
  faqs: { q: string; a: string }[];
  services: { name: string; price: string; desc: string }[];
};

export const businessConfigs: Record<BusinessSlug, BusinessConfig> = {
  salon: {
    slug: 'salon',
    name: 'Lilland Salon',
    tagline: 'Premium grooming and beauty in Nairobi.',
    phone: '+254 700 111 222',
    whatsapp: '254700111222',
    address: 'Kimathi Street, Nairobi CBD',
    hours: 'Mon–Sat 9am–8pm · Sun 10am–6pm',
    accent: '#8B5E3C',
    welcome: 'Hi! I\'m the Lilland Salon assistant. I can help with services, pricing, booking, and opening hours. What would you like to know?',
    suggestedQuestions: [
      'What services do you offer?',
      'How much is a haircut?',
      'What are your opening hours?',
      'How do I book an appointment?'
    ],
    faqs: [
      { q: 'What services do you offer?', a: 'We offer haircuts, beard trims, braiding, dreadlocks maintenance, deep conditioning, and facials. Full pricing is on the services section of this page.' },
      { q: 'What are your opening hours?', a: 'Monday to Saturday, 9am to 8pm. Sunday, 10am to 6pm.' },
      { q: 'Where are you located?', a: 'We\'re on Kimathi Street in Nairobi CBD, next to Lyric House.' },
      { q: 'How do I book?', a: 'Use the booking form on this page, or WhatsApp us on +254 700 111 222.' },
      { q: 'Do you accept card payments?', a: 'Yes — we accept cash, M-Pesa, and card.' },
      { q: 'Do you have female stylists?', a: 'Yes, our team includes stylists specialized in all hair types. You can pick a stylist in the booking form.' }
    ],
    services: [
      { name: 'Signature Haircut', price: 'KES 1,200', desc: 'Consultation, wash, cut, and style.' },
      { name: 'Beard Trim & Shape', price: 'KES 600', desc: 'Precision shaping with hot towel finish.' },
      { name: 'Braiding', price: 'KES 2,500', desc: 'Knotless braids, cornrows, or custom styles.' },
      { name: 'Dreadlocks Maintenance', price: 'KES 1,500', desc: 'Retwist, wash, and scalp treatment.' },
      { name: 'Deep Conditioning', price: 'KES 1,800', desc: 'Repair and restore for dry or damaged hair.' },
      { name: 'Glow Facial', price: 'KES 2,000', desc: 'Cleanse, exfoliate, mask, and moisturize.' }
    ]
  },
  restaurant: {
    slug: 'restaurant',
    name: 'Lilland Butchery & Restaurant',
    tagline: 'Fresh cuts by the kilo. Hot grills by the plate.',
    phone: '+254 700 333 444',
    whatsapp: '254700333444',
    address: 'Ngong Road, opposite Prestige Plaza',
    hours: 'Every day · 7am – 10pm',
    accent: '#7C2D12',
    welcome: 'Welcome to Lilland Butchery & Restaurant! Ask me about fresh cuts, grilled dishes, prices, delivery, or reservations.',
    suggestedQuestions: [
      'What fresh cuts do you have?',
      'Do you deliver?',
      'What grilled dishes are on the menu?',
      'Can I make a reservation?'
    ],
    faqs: [
      { q: 'Do you deliver?', a: 'Yes — we deliver within 5km of Ngong Road for a flat KES 150 fee. Orders above KES 2,000 are free.' },
      { q: 'What are your opening hours?', a: 'We\'re open every day from 7am to 10pm.' },
      { q: 'Where are you located?', a: 'Ngong Road, opposite Prestige Plaza.' },
      { q: 'Do you take M-Pesa?', a: 'Yes — M-Pesa, cash, and card are all accepted.' },
      { q: 'Can I reserve a table?', a: 'Yes — use the reservation form on this page or WhatsApp us on +254 700 333 444.' },
      { q: 'Is the meat fresh?', a: 'Yes — we receive fresh stock daily from local farms and cut to order.' }
    ],
    services: [
      { name: 'Beef (per kg)', price: 'KES 650', desc: 'Fresh, locally sourced beef.' },
      { name: 'Goat (per kg)', price: 'KES 700', desc: 'Tender goat meat, cut to order.' },
      { name: 'Chicken (whole)', price: 'KES 550', desc: 'Farm-fresh whole chicken.' },
      { name: 'Grilled Beef Platter', price: 'KES 950', desc: 'Served with kachumbari and ugali.' },
      { name: 'Nyama Choma (per kg)', price: 'KES 1,200', desc: 'Slow-grilled goat or beef.' },
      { name: 'Chicken Wings (6pc)', price: 'KES 650', desc: 'Marinated, grilled, and served hot.' }
    ]
  },
  cleaning: {
    slug: 'cleaning',
    name: 'Lilland Cleaning Co.',
    tagline: 'Professional cleaning for homes, offices, and Airbnbs.',
    phone: '+254 700 555 666',
    whatsapp: '254700555666',
    address: 'Westlands, Nairobi',
    hours: 'Mon–Sat 7am–6pm',
    accent: '#0E7490',
    welcome: 'Hi! I\'m the Lilland Cleaning assistant. I can help you choose a service, get a quick estimate, or book a cleaning. What do you need cleaned?',
    suggestedQuestions: [
      'What services do you offer?',
      'How much does a home clean cost?',
      'Do you clean offices?',
      'How do I get a quote?'
    ],
    faqs: [
      { q: 'What services do you offer?', a: 'Home cleaning, deep cleaning, office cleaning, move-in and move-out, carpet and upholstery, Airbnb turnovers, and post-construction cleaning.' },
      { q: 'How much does a home clean cost?', a: 'Regular home cleaning starts at KES 2,500 for a 1-bedroom. Use the instant quote estimator on this page for a custom estimate.' },
      { q: 'Do you clean offices?', a: 'Yes — we offer daily, weekly, or monthly office cleaning contracts.' },
      { q: 'How do I get a quote?', a: 'Use the quote estimator on this page or the quote request form. We confirm final pricing after a quick assessment.' },
      { q: 'Which areas do you cover?', a: 'Westlands, Kilimani, Lavington, Karen, and surrounding Nairobi neighborhoods.' }
    ],
    services: [
      { name: 'Regular Home Clean', price: 'From KES 2,500', desc: 'Sweeping, mopping, dusting, bathrooms, kitchen.' },
      { name: 'Deep Clean', price: 'From KES 6,500', desc: 'Everything in regular plus inside appliances, windows, and corners.' },
      { name: 'Office Cleaning', price: 'From KES 4,500', desc: 'Per visit or monthly contract.' },
      { name: 'Move-In / Move-Out', price: 'From KES 7,500', desc: 'Empty-unit deep clean, ready for handover.' },
      { name: 'Airbnb Turnover', price: 'From KES 3,000', desc: 'Fast turnaround between guests.' },
      { name: 'Carpet & Upholstery', price: 'From KES 3,500', desc: 'Steam clean, stain removal, and deodorizing.' }
    ]
  }
};

const FALLBACK = (c: BusinessConfig) =>
  `I want to be accurate. Could you rephrase that, or WhatsApp us on ${c.phone}? A team member will help right away.`;

const STOP = new Set(['what','when','where','which','your','you','does','this','that','have','with','about','there','from','will','would','could','should','much','many','the','and','for','are','can','how','who','why','any','our','its','is','do','a','an','i','of','to','on','in','it']);
const words = (s: string) => s.toLowerCase().split(/\W+/).filter((w) => w.length > 2 && !STOP.has(w));

// [message pattern, FAQ-question pattern]: routes common intents to the matching FAQ
const INTENTS: [RegExp, RegExp][] = [
  [/\b(hours?|open|opening|close|closing)\b/, /hours/],
  [/\b(where|location|address|directions)\b/, /located|where/],
  [/\b(book|appointment|reserve|reservation|table)\b/, /book|reserve/],
  [/\b(pay|payment|payments|m-?pesa|card|cash)\b/, /pay|m-pesa|card/],
  [/\bdeliver\w*\b/, /deliver/],
  [/\b(areas?|cover|neighbou?rhoods?)\b/, /areas/]
];

function overlap(m: string[], q: string) {
  const qw = new Set(words(q));
  return m.filter((w) => qw.has(w)).length;
}

export function matchFaq(slug: string, message: unknown): string {
  if (!Object.prototype.hasOwnProperty.call(businessConfigs, slug)) return 'Sorry, I can\'t help with that.';
  const c = businessConfigs[slug as BusinessSlug];
  if (typeof message !== 'string' || !message.trim()) return 'How can I help you today?';
  const text = message.toLowerCase();
  const mw = words(text);

  for (const [msgRe, faqRe] of INTENTS) {
    if (msgRe.test(text)) {
      const f = c.faqs.find((x) => faqRe.test(x.q.toLowerCase()));
      if (f) return f.a;
    }
  }
  const scored = c.faqs.map((f) => ({ f, s: overlap(mw, f.q) })).sort((a, b) => b.s - a.s);
  if (scored[0] && scored[0].s >= 2) return scored[0].f.a;

  const svc = c.services.find((s) => words(s.name).some((w) => text.includes(w)));
  if (svc) return `${svc.name}: ${svc.price}. ${svc.desc}`;

  if (/\b(price|prices|cost|how much|fee|rates?)\b/.test(text)) {
    const top = c.services.slice(0, 3).map((s) => `${s.name} (${s.price})`).join(', ');
    return `Our most popular services are: ${top}. See the full price list on this page.`;
  }
  if (/\b(services?|offer|menu)\b/.test(text)) return `We offer: ${c.services.map((s) => s.name).join(', ')}.`;
  if (scored[0] && scored[0].s >= 1) return scored[0].f.a;
  return FALLBACK(c);
}