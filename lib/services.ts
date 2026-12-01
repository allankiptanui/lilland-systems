export type Service = {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  benefits: string[];
  features: string[];
  useCases: string[];
  icon: string;
};

export const services: Service[] = [
  {
    slug: 'web-development',
    number: '01',
    title: 'Website Design & Development',
    short: 'Custom, mobile-first websites that convert visitors into customers.',
    description:
      'We design and build fast, mobile-first websites for small businesses — from a one-page landing site to a full booking or e-commerce platform.',
    benefits: [
      'Look credible to customers who Google you before visiting',
      'Capture bookings and orders 24/7 without staff overhead',
      'Rank for local searches like "salon near me"',
      'Stop losing customers to competitors with better websites'
    ],
    features: [
      'Mobile-first responsive design',
      'WhatsApp and M-Pesa integration',
      'Booking and order forms',
      'Google Maps and local SEO',
      'Gallery and portfolio sections',
      'Admin-editable content'
    ],
    useCases: ['Salons', 'Restaurants', 'Cleaning companies', 'Retail shops', 'Professional services'],
    icon: 'Globe'
  },
  {
    slug: 'ai-chatbots',
    number: '02',
    title: 'AI Customer Service & Chatbots',
    short: 'A 24/7 assistant that answers questions, captures leads, and books appointments.',
    description:
      'We deploy a configurable AI chatbot trained on your business — services, prices, hours, policies, and FAQs.',
    benefits: [
      'Respond to customers at 2am when no one is awake',
      'Capture leads that would otherwise bounce',
      'Reduce repetitive questions to your staff',
      'Never invent prices or bookings — answers grounded in your data'
    ],
    features: [
      'Business-specific knowledge base',
      'Lead capture and contact collection',
      'Human escalation for complex queries',
      'Works in demo mode without an API key',
      'Configurable personality and branding',
      'Analytics on conversation topics'
    ],
    useCases: ['Customer support', 'Lead qualification', 'Booking assistance', 'FAQ handling'],
    icon: 'Bot'
  },
  {
    slug: 'analytics',
    number: '03',
    title: 'Data Analytics & Business Intelligence',
    short: 'See what is actually making you money — and what to do about it.',
    description:
      'We set up a simple analytics dashboard that shows revenue, bookings, customers, and conversion — filtered by date, service, and channel.',
    benefits: [
      'Know your best-performing services and hours',
      'Spot slow days before they hurt revenue',
      'Understand customer retention and repeat rates',
      'Make pricing decisions with data, not gut feeling'
    ],
    features: [
      'Revenue and booking dashboards',
      'Customer acquisition and retention metrics',
      'Service and product performance',
      'CSV export and detailed records',
      'Insight panel with plain-language summaries',
      'Works with your existing data sources'
    ],
    useCases: ['Salons', 'Restaurants', 'Retail', 'Service businesses'],
    icon: 'BarChart3'
  },
  {
    slug: 'automation',
    number: '04',
    title: 'Business Automation & Digital Systems',
    short: 'Replace WhatsApp chaos with systems that run themselves.',
    description:
      'We automate the repetitive parts of your business — booking confirmations, reminders, invoices, lead follow-ups, and reporting.',
    benefits: [
      'Save hours of manual admin per week',
      'Reduce no-shows with automatic reminders',
      'Send invoices and receipts without lifting a finger',
      'Follow up with leads consistently, not when you remember'
    ],
    features: [
      'Booking confirmations and reminders',
      'Invoice and receipt generation',
      'Lead nurture sequences',
      'WhatsApp Business API integration',
      'Google Calendar sync',
      'Custom workflow design'
    ],
    useCases: ['Salons', 'Clinics', 'Cleaning companies', 'Professional services'],
    icon: 'Workflow'
  },
  {
    slug: 'marketing',
    number: '05',
    title: 'Digital Marketing, SEO & Online Visibility',
    short: 'Get found by customers who are already searching for you.',
    description:
      'We help your business show up when customers search on Google — through local SEO, Google Business Profile optimization, content, and paid campaigns.',
    benefits: [
      'Rank for "near me" searches in your area',
      'Convert Google Maps views into calls and visits',
      'Build a content moat your competitors cannot copy',
      'Measure every shilling spent on ads'
    ],
    features: [
      'Google Business Profile setup and optimization',
      'Local SEO and keyword strategy',
      'Content creation and publishing',
      'Instagram and TikTok content strategy',
      'Paid ad campaign management',
      'Monthly performance reporting'
    ],
    useCases: ['Local services', 'Restaurants', 'Retail', 'Health and wellness'],
    icon: 'TrendingUp'
  }
];
