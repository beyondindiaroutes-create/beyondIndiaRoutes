import { SITE_URL } from '@/lib/seo';
export default function sitemap() {
  return [
    ['/', 1.0, 'weekly'],
    ['/rooms', 0.9, 'monthly'],
    ['/gallery', 0.6, 'monthly'],
    ['/about', 0.6, 'yearly'],
    ['/contact', 0.7, 'yearly'],
  ].map(([path, priority, changeFrequency]) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }));
}
