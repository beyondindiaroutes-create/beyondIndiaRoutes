import { BUSINESS } from './data';

// Set NEXT_PUBLIC_SITE_URL to your real domain (e.g. https://www.biharsacredtrails.com) before deploying.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.example.com').replace(/\/$/, '');
export const absolute = (p = '/') => SITE_URL + p;

export const DEFAULT_TITLE = 'Bodh Gaya, Rajgir & Nalanda Tour Packages | Pickup, Stay & Guide';
export const DEFAULT_DESC =
  'Plan your Bihar Buddhist-circuit trip online: Gaya airport pickup, Mahabodhi Temple, Rajgir, Nalanda and Pawapuri sightseeing, peaceful rooms in Bodh Gaya, vegetarian meals and an instant price estimate.';
export const KEYWORDS = [
  'Bodh Gaya tour package', 'Bodh Gaya taxi service', 'Gaya airport pickup', 'Rajgir Nalanda day trip from Bodh Gaya',
  'Buddhist circuit tour Bihar', 'Bodh Gaya hotel near Mahabodhi Temple', 'Bihar tour planner', 'Mahabodhi Temple visit',
  'Nalanda University ruins tour', 'Pawapuri Jal Mandir', 'Bodh Gaya Rajgir Nalanda tour',
];

// Per-page metadata with its own canonical URL + social cards.
export function pageMeta({ title, description = DEFAULT_DESC, path = '/', keywords }) {
  const t = typeof title === 'string' ? title : title?.absolute || DEFAULT_TITLE;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'en_IN', siteName: BUSINESS.name, url: path, title: t, description },
    twitter: { card: 'summary_large_image', title: t, description },
  };
}
