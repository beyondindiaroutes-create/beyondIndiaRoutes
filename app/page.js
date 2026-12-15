import Hero from '@/components/Hero';
import Categories from '@/components/Categories';
import TripPlanner from '@/components/TripPlanner';
import BookingForm from '@/components/BookingForm';
import GalleryGrid from '@/components/GalleryGrid';
import Testimonials from '@/components/Testimonials';
import Faq from '@/components/Faq';
import QRBooking from '@/components/QRBooking';
import LotusDivider from '@/components/LotusDivider';
import JsonLd from '@/components/JsonLd';
import Link from 'next/link';
import { SITES, FAQS } from '@/lib/data';
import { pageMeta, DEFAULT_DESC, KEYWORDS } from '@/lib/seo';

export const metadata = pageMeta({
  title: { absolute: 'Bodh Gaya, Rajgir & Nalanda Tour Packages | Pickup, Stay & Guide | Bihar Sacred Trails' },
  description: DEFAULT_DESC,
  path: '/',
  keywords: KEYWORDS,
});

const sitesLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Sacred sites on the Bihar Buddhist circuit',
  itemListElement: SITES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'TouristAttraction', name: s.name, description: s.desc } })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={sitesLd} />
      <Hero />
      <Categories />
      <LotusDivider />
      <TripPlanner />
      <section className="mx-auto max-w-3xl px-5 pb-10"><BookingForm id="details" title="Almost there — your details" /></section>
      <LotusDivider />
      <section className="section">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><p className="eyebrow">Gallery</p><h2 className="h2 mt-3">Moments of stillness</h2></div>
          <Link href="/gallery" className="btn-ghost">Full gallery →</Link>
        </div>
        <GalleryGrid limit={8} />
      </section>
      <Testimonials />
      <Faq items={FAQS} />
      <QRBooking />
    </>
  );
}
