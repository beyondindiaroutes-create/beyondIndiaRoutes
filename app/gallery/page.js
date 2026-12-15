import GalleryGrid from '@/components/GalleryGrid';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({
  title: 'Photo Gallery — Bodh Gaya, Rajgir & Nalanda',
  description: 'Photos of the Mahabodhi Temple, Great Buddha, Rajgir hills, Nalanda ruins and Pawapuri Jal Mandir from our Bihar Buddhist-circuit tours.',
  path: '/gallery',
});
export default function Gallery() {
  return (
    <section className="section">
      <p className="eyebrow">Gallery</p>
      <h1 className="h2 mt-3">Bodh Gaya, Rajgir, Nalanda & beyond</h1>
      <p className="mb-10 mt-3 max-w-xl opacity-75"><code></code> <code></code></p>
      <GalleryGrid />
    </section>
  );
}
