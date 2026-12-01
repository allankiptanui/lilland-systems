export type Demo = {
  slug: string;
  title: string;
  industry: string;
  problem: string;
  solution: string;
  features: string[];
  href: string;
  accent: string;
};

export const demos: Demo[] = [
  {
    slug: 'salon',
    title: 'Lilland Salon',
    industry: 'Salon & Barbershop',
    problem: 'Salons in Kenya are invisible on Google — 88% have no website, so customers searching "salon near me" never find them.',
    solution: 'A premium booking-first website with service pricing, stylist profiles, and an AI concierge that helps customers choose and book.',
    features: ['Service catalog with pricing', 'Live booking flow', 'Stylist profiles', 'AI concierge', 'Analytics events'],
    href: '/demos/salon',
    accent: '#8B5E3C'
  },
  {
    slug: 'restaurant',
    title: 'Lilland Butchery & Restaurant',
    industry: 'Butchery & Restaurant',
    problem: 'Butcheries and restaurants rely on phone calls and WhatsApp screenshots to take orders, losing customers who want to browse and order online.',
    solution: 'A dual business site with fresh-cut catalog by the kilo, grilled menu, cart, pickup or delivery checkout, and table reservations.',
    features: ['Fresh cut catalog', 'Grill menu with cart', 'Pickup & delivery', 'Table reservations', 'AI concierge'],
    href: '/demos/restaurant',
    accent: '#7C2D12'
  },
  {
    slug: 'cleaning',
    title: 'Lilland Cleaning Co.',
    industry: 'Cleaning Services',
    problem: 'Cleaning companies get leads through referrals and lose them to slow quote turnaround and no online presence.',
    solution: 'A trust-first services site with an instant quote estimator, service packages, and an AI lead-qualification assistant.',
    features: ['Service packages', 'Instant quote estimator', 'Quote request form', 'AI concierge', 'Analytics events'],
    href: '/demos/cleaning',
    accent: '#0E7490'
  },
  {
    slug: 'chatbot',
    title: 'Lilland AI Concierge',
    industry: 'AI Customer Service',
    problem: 'Small businesses cannot afford staff to answer customer questions 24/7, and generic chatbots invent prices and bookings.',
    solution: 'One reusable chatbot engine configurable per business — grounded in each business\'s data, with lead capture, escalation, and a working demo mode.',
    features: ['Configurable per business', 'Grounded answers', 'Lead capture', 'Human escalation', 'Analytics'],
    href: '/demos/chatbot',
    accent: '#4C1D95'
  },
  {
    slug: 'analytics',
    title: 'Lilland Analytics',
    industry: 'Analytics & BI',
    problem: 'Business owners make pricing and staffing decisions on gut feeling because their data is scattered across WhatsApp, M-Pesa, and notebooks.',
    solution: 'A SaaS-grade analytics dashboard showing live events from the three demo businesses — revenue, conversions, funnel, and data-driven insights.',
    features: ['Live event aggregation', 'Conversion funnel', 'Popular services', 'Insights panel', 'CSV export'],
    href: '/demos/analytics',
    accent: '#1E3A8A'
  }
];