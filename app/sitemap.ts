import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  return ['', '/services', '/portfolio', '/pricing', '/about', '/contact'].map((p) => ({ url: `${base}${p}` }));
}