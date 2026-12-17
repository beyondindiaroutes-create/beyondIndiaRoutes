import Link from 'next/link';
import Photo from '@/components/Photo';
import RoomsDetail from '@/components/RoomsDetail';
import BookingForm from '@/components/BookingForm';
import Faq from '@/components/Faq';
import JsonLd from '@/components/JsonLd';
import LotusDivider from '@/components/LotusDivider';
import {
  BUSINESS,
  ROOMS,
  PARTNER_HOTELS,
  PICKUPS,
  VEHICLES,
  ROOM_FAQS,
  MEAL_PER_PERSON_DAY,
} from '@/lib/data';
import { inr } from '@/lib/pricing';
import { pageMeta, absolute } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Rooms & Partner Hotels near Mahabodhi Temple, Bodh Gaya',
  description:
    'Peaceful A/C and non-A/C rooms in Bodh Gaya across Hotel Orchid Bodhgaya, Hotel Regency, and Hotel Manokamana. Tariffs from ₹1,500 per night, optional breakfast, vegetarian meals, and airport pickup.',
  path: '/rooms',
  keywords: [
    'hotel near Mahabodhi Temple',
    'Hotel Orchid Bodhgaya',
    'Hotel Regency Bodh Gaya',
    'Hotel Manokamana Bodh Gaya',
    'Bodh Gaya hotel rooms',
    'A/C rooms Bodh Gaya',
  ],
});

const hotelLd = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: BUSINESS.stayName,
  url: absolute('/rooms'),
  image: absolute('/images/rooms-hero.jpg'),
  priceRange: '₹1,500 - ₹4,900',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bodh Gaya',
    addressRegion: 'Bihar',
    postalCode: '824231',
    addressCountry: 'IN',
  },
  amenityFeature: [
    'Air conditioning',
    'Free Wi-Fi',
    'LED TV',
    'Room service',
    '24/7 support',
    'Multi-cuisine dining',
    'Cab assistance',
  ].map((n) => ({ '@type': 'LocationFeatureSpecification', name: n, value: true })),
  makesOffer: PARTNER_HOTELS.flatMap((hotel) =>
    hotel.rooms.map((r) => ({
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: r.ep,
      itemOffered: {
        '@type': 'HotelRoom',
        name: `${hotel.name} — ${r.name}`,
        occupancy: { '@type': 'QuantitativeValue', maxValue: r.guests },
      },
    }))
  ),
};

const services = [
  ['🛕', 'Next to the sacred sites', '850 m to 1.2 km from the Mahabodhi Temple, the 80 ft Great Buddha and the Thai and Bhutanese monasteries.'],
  ['🌿', 'Calm, clean rooms', 'Quiet rooms with daily housekeeping across all partner properties, built for rest after sightseeing.'],
  ['🍛', 'Vegetarian dining', `Wholesome vegetarian meals and breakfast. Add the meal plan for ${inr(MEAL_PER_PERSON_DAY)} per person per day.`],
  ['🛜', 'Wi-Fi & comfort', 'Free Wi-Fi, LED TV, geyser, and room service in every room category.'],
  ['🚗', 'Pickup & cab assistance', 'Airport, station or hotel pickup and a driver for Rajgir, Nalanda and Gaya day trips.'],
  ['☎️', '24/7 support', 'Late arrival at Gaya airport? Our team answers calls and WhatsApp around the clock.'],
];

export default function RoomsPage() {
  return (
    <>
      <JsonLd data={hotelLd} />

      <section className="relative isolate overflow-hidden">
        <Photo
          slot="rooms-hero"
          alt="Peaceful stay near the Mahabodhi Temple, Bodh Gaya"
          grad="from-forest/40 via-[#73512f]/55 to-midnight/80"
          w={1600}
          priority
          className="absolute inset-0 h-full w-full opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101d18]/95 via-[#17251f]/80 to-[#191b19]/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#d4a84f]/20 via-transparent to-midnight" />
        <div className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-gold/25 blur-3xl" />
        <div className="pointer-events-none absolute right-[12%] top-10 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:py-28 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-midnight/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold shadow-lg backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_12px_rgba(212,168,79,0.95)]" />
              Stay in Bodh Gaya
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-tight tracking-tight text-white md:text-6xl">
              Peaceful rooms near the <span className="text-gold">Mahabodhi Temple</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
              Rest well between sacred sites. Compare rooms across <strong>Hotel Orchid Bodhgaya</strong>,{' '}
              <strong>Hotel Regency</strong>, and <strong>Hotel Manokamana</strong>, add breakfast and vegetarian
              meals, and let us handle pickup and sightseeing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#rooms" className="btn-gold shadow-[0_10px_35px_rgba(212,168,79,0.28)]">Explore rooms &amp; rates</Link>
              {PARTNER_HOTELS.map((h) => (
                <Link key={h.id} href={`#${h.id}`} className="rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:border-gold hover:bg-gold/15">
                  {h.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:justify-self-end">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold/40 via-white/10 to-emerald-300/20 blur-xl" />
            <div className="relative rounded-[2rem] border border-gold/50 bg-gradient-to-br from-[#244239] via-[#1b302c] to-[#14232e] p-6 text-white shadow-2xl shadow-midnight/40 md:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f1dba5]">A stay made simple</p>
              <p className="mt-3 font-display text-2xl text-white">Everything you need, close by.</p>
              <div className="mt-6 space-y-4">
                {[
                  ['01', 'Choose your room', 'Compare room types and nightly rates'],
                  ['02', 'Add breakfast', 'Make your stay more convenient'],
                  ['03', 'Plan your pickup', 'Get help with airport and local travel'],
                ].map(([step, title, detail]) => (
                  <div key={step} className="flex gap-4 border-t border-white/20 pt-4">
                    <span className="font-display text-lg font-semibold text-[#f1dba5]">{step}</span>
                    <div>
                      <p className="font-semibold text-white">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/85">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Interactive RoomsDetail from existing ROOMS */}
      <section id="rooms" className="section">
        <p className="eyebrow">Quick Estimator · {BUSINESS.stayName}</p>
        <h2 className="h2 mt-3">Choose your room</h2>
        <p className="mt-3 max-w-2xl opacity-75">
          Rates are per night and exclude taxes. Select a room to add it to your trip estimate.
        </p>
        <RoomsDetail />
      </section>

      <LotusDivider />

      {/* Separate Sections for Hotel Orchid, Hotel Regency & Hotel Manokamana */}
      <section className="section space-y-20">
        <div>
          <p className="eyebrow">Hotels & Room Categories</p>
          <h2 className="h2 mt-3">Explore stays in Bodh Gaya</h2>
          <p className="mt-3 max-w-2xl opacity-75">
            Select from boutique monastery-side stays, 3-star comfort suites, or budget-friendly family rooms.
          </p>
        </div>

        {PARTNER_HOTELS.map((hotel) => (
          <div key={hotel.id} id={hotel.id} className="scroll-mt-24">
            {/* Hotel Header Card */}
            <div className="glass overflow-hidden rounded-3xl">
              <div className="grid lg:grid-cols-12">
                <div className="relative min-h-[260px] lg:col-span-5">
                  <Photo
                    slot={hotel.slot}
                    alt={hotel.name}
                    grad={hotel.g}
                    w={900}
                    className="h-full w-full"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-midnight/80 px-3 py-1 text-xs font-medium text-gold backdrop-blur-md">
                    {hotel.rating}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs uppercase tracking-widest text-gold">{hotel.distanceFromTemple}</p>
                      <p className="text-xs opacity-60">{hotel.address}</p>
                    </div>
                    <h3 className="mt-2 font-display text-2xl md:text-3xl">{hotel.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed opacity-80">{hotel.tagline}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {hotel.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs opacity-85"
                        >
                          ✓ {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                    <span className="opacity-70">
                      Starting from{' '}
                      <strong className="text-base text-gold">
                        {inr(Math.min(...hotel.rooms.map((r) => r.ep)))}
                      </strong>{' '}
                      / night
                    </span>
                    <Link href="#book-room" className="text-gold hover:underline">
                      Enquire for this hotel →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Hotel Room Types */}
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {hotel.rooms.map((room) => (
                <div key={room.id} className="glass flex flex-col overflow-hidden rounded-3xl">
                  <div className="relative h-52 w-full">
                    <Photo
                      slot={room.slot}
                      alt={`${hotel.name} - ${room.name}`}
                      grad={room.g}
                      w={700}
                      className="h-full w-full"
                    />
                    <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-midnight">
                      {room.ac ? 'A/C' : 'Non-A/C'} · Up to {room.guests} Guests
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h4 className="font-display text-xl">{room.name}</h4>
                      <p className="mt-1 text-xs opacity-65">
                        {room.bedType} · {room.size}
                      </p>

                      <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-white/5 p-3 text-xs">
                        <div>
                          <span className="block opacity-60">Room only</span>
                          <span className="mt-0.5 block font-display text-base font-medium">
                            {inr(room.ep)}
                          </span>
                        </div>
                        <div className="border-l border-white/10 pl-3">
                          <span className="block opacity-60">With breakfast</span>
                          <span className="mt-0.5 block font-display text-base font-medium text-gold">
                            {inr(room.cp)}
                          </span>
                        </div>
                      </div>

                      <ul className="mt-4 space-y-1.5 text-xs opacity-80">
                        {room.perks.map((perk) => (
                          <li key={perk}>• {perk}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-2">
                      <Link href="#book-room" className="btn-ghost block w-full text-center text-sm">
                        Reserve {room.name}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <LotusDivider />

      {/* Full Comparison Table across all hotels */}
      <section className="section">
        <p className="eyebrow">At a glance</p>
        <h2 className="h2 mt-3">Compare all hotels & rooms</h2>
        <div className="glass mt-10 overflow-x-auto rounded-3xl">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 font-display text-base">
                <th className="p-4 font-normal opacity-70">Hotel & Room</th>
                <th className="p-4 font-medium">Guests</th>
                <th className="p-4 font-medium">Air conditioning</th>
                <th className="p-4 font-medium">Room only / night</th>
                <th className="p-4 font-medium">With breakfast / night</th>
                <th className="p-4 font-medium">Extras</th>
              </tr>
            </thead>
            <tbody className="[&_td]:p-4 [&_th]:p-4 [&_th]:font-normal [&_tr]:border-b [&_tr]:border-white/5">
              {PARTNER_HOTELS.flatMap((hotel) =>
                hotel.rooms.map((r) => (
                  <tr key={r.id}>
                    <th className="font-medium">
                      <span className="block text-xs text-gold">{hotel.name}</span>
                      {r.name}
                    </th>
                    <td>Up to {r.guests}</td>
                    <td>{r.ac ? 'Yes' : 'No (ceiling fan)'}</td>
                    <td>{inr(r.ep)}</td>
                    <td className="text-gold">{inr(r.cp)}</td>
                    <td>{r.bedType} · {r.perks.filter((p) => p !== 'Air conditioning').slice(0, 2).join(' · ')}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section !pt-0">
        <p className="eyebrow">Services</p>
        <h2 className="h2 mt-3">Everything for a restful stay</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([icon, t, d]) => (
            <div key={t} className="glass rounded-3xl p-6">
              <div className="text-3xl">{icon}</div>
              <h3 className="mt-3 font-display text-xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-75">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section !pt-0">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass rounded-3xl p-8">
            <h2 className="font-display text-2xl">Good to know</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed opacity-85">
              <li>• Check-out is at 12:00 noon; early check-in or late check-out on request, subject to availability.</li>
              <li>• Extra person: ₹500 per night. Rates exclude taxes.</li>
              <li>• Prices on this website are estimates; our team confirms availability and the final amount.</li>
              <li>• No payment is taken on the website.</li>
            </ul>
          </div>
          <div className="glass rounded-3xl p-8">
            <h2 className="font-display text-2xl">Getting here</h2>
            <ul className="mt-4 space-y-2 text-sm opacity-85">
              {PICKUPS.filter((p) => p.km).map((p) => (
                <li key={p.id}>• {p.name} — about {p.km} km from Bodh Gaya</li>
              ))}
            </ul>
            <p className="mt-4 text-xs opacity-60">
              Vehicles: {VEHICLES.map((v) => `${v.name} (${v.seats} seats)`).join(' · ')}
            </p>
          </div>
        </div>
      </section>

      <Faq items={ROOM_FAQS} eyebrow="Stay questions" title="Rooms: your questions answered" />

      <section className="section !pt-0">
        <div className="mx-auto max-w-3xl">
          <BookingForm id="book-room" title="Reserve your room" />
        </div>
      </section>
    </>
  );
}
