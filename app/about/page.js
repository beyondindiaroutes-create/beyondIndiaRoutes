import Link from 'next/link';
import Photo from '@/components/Photo';
import { CATEGORIES } from '@/lib/data';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'About Us — Local Bodh Gaya Travel Team',
  description: 'A Bodh Gaya based team for Buddhist-circuit tours: airport pickup, Mahabodhi Temple, Rajgir, Nalanda and Pawapuri sightseeing, peaceful rooms, vegetarian meals and local guides.',
  path: '/about',
});

export default function About() {
  return (
    <section className="section">
      <p className="eyebrow">About us</p>
      <h1 className="h2 mt-3 max-w-3xl">Local hospitality for one of the world’s oldest pilgrim trails</h1>
      <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
        <Photo slot="about-1" alt="A calm lotus pond at sunrise in Bihar" className="aspect-[4/3] w-full rounded-[2rem] shadow-2xl" />
        <div className="space-y-4 text-lg leading-relaxed opacity-90">
          <p>We are a Bodh Gaya based team that handles your whole Bihar journey: airport or station pickup, the sacred sites of Bodh Gaya, Rajgir, Nalanda and Pawapuri, comfortable rooms near the Mahabodhi Temple, wholesome vegetarian food and a relaxed departure.</p>
          <p>Our promise is simple: clear prices, honest timing, and guides who love the stories behind every stone.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/#planner" className="btn-gold">Plan your trip</Link>
            <Link href="/rooms" className="btn-ghost">See our rooms</Link>
          </div>
        </div>
      </div>

      <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
        <div className="order-2 space-y-4 leading-relaxed opacity-85 lg:order-1">
          <h2 className="font-display text-3xl">The Buddhist circuit, without the stress</h2>
          <p>Most pilgrims combine Bodh Gaya with the hills of Rajgir, the ruins of Nalanda University and the Jain lotus-pond temple at Pawapuri. Our trip planner shows every site on one map, adds the distance as you choose, and gives you a live estimate before you ever call us.</p>
          <p>Prefer to go slowly? Add a local guide, a second night in Bodh Gaya or a vegetarian meal plan and the price adjusts instantly.</p>
        </div>
        <Photo slot="about-2" alt="A quiet trail leading to a Bodhi tree" className="order-1 aspect-[4/3] w-full rounded-[2rem] shadow-2xl lg:order-2" />
      </div>

      <h2 className="mt-24 text-center font-display text-3xl">Everything in one plan</h2>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
        {CATEGORIES.map((c) => (
          <div key={c.id} className="glass rounded-3xl p-5">
            <div className="text-3xl">{c.icon}</div>
            <h3 className="mt-2 font-display text-lg">{c.title}</h3>
            <p className="mt-1 text-sm opacity-70">{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
