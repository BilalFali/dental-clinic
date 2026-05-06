import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://dental-template.vercel.app';
const LOCALES = ['en', 'fr', 'ar'];
const PAGES = ['', '/services', '/about', '/team', '/gallery', '/reviews', '/faq', '/booking', '/contact', '/pricing', '/blog'];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const page of PAGES) {
      entries.push({
        url: `${BASE_URL}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: page === '' ? 'weekly' : 'monthly',
        priority: page === '' ? 1 : 0.7,
      });
    }
  }

  return entries;
}
