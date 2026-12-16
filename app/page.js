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
    <div className="landing-page">
      <JsonLd data={sitesLd} />
      <Hero />
      <Categories />
      <section className="mx-auto max-w-7xl px-5 pb-10">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-midnight px-6 py-10 text-white shadow-[0_24px_70px_rgba(38,55,68,0.18)] sm:px-10 md:flex md:items-center md:justify-between md:gap-8 md:px-14 md:py-12">
          <div className="pointer-events-none absolute -right-12 -top-24 -z-10 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 right-1/3 -z-10 h-56 w-56 rounded-full bg-sky-300/10 blur-3xl" />
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Your journey, your pace</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-tight sm:text-4xl">A meaningful trip begins with a simple plan.</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">Choose the places that call to you. We’ll help shape the rest around your time and comfort.</p>
          </div>
          <div className="mt-6 flex shrink-0 flex-wrap gap-3 md:mt-0">
            <Link href="#planner" className="btn-gold">Start planning <span aria-hidden="true">→</span></Link>
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition hover:border-gold/70 hover:bg-white/10">Talk to our team</Link>
          </div>
        </div>
      </section>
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
    </div>
  );
}
