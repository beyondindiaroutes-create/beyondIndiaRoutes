import { makeOg } from '@/lib/ogImage';
export const runtime = 'edge';
export const alt = 'Beyond India Routes - Bodh Gaya, Rajgir & Nalanda tours';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() { return makeOg(); }
