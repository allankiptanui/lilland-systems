export const site = {
  name: 'Lilland Systems',
  short: 'Lilland',
  tagline: 'Systems that grow with you.',
  description:
    'Websites, AI customer service, analytics, and automation for ambitious small businesses — the digital infrastructure big companies take for granted.',
  email: 'hello@lilland.systems',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '254712510424',
  location: 'Nairobi, Kenya',
  socials: {
    instagram: 'https://instagram.com/lilland.systems',
    linkedin: 'https://linkedin.com/company/lilland-systems',
    github: 'https://github.com/lilland-systems'
  }
};

export const nav = [
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' }
];
