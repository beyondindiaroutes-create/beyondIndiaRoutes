'use client';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useTrip } from '@/lib/TripContext';
import { ROOMS } from '@/lib/data';
import { inr } from '@/lib/pricing';
import Photo from './Photo';

export default function RoomsDetail() {
  const { trip, patch } = useTrip();
  const router = useRouter();
  const choose = (id) => patch({ roomId: id, nights: Math.max(1, trip.nights) });
  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-3">
      {ROOMS.map((r) => (
        <motion.article key={r.id} whileHover={{ y: -6 }} className={`glass flex flex-col overflow-hidden rounded-3xl ${trip.roomId === r.id ? 'ring-2 ring-gold' : ''}`}>
          <div className="relative">
            <Photo slot={`room-${r.id}`} alt={`${r.name} at the stay near Mahabodhi Temple, Bodh Gaya`} grad={r.g} className="aspect-[4/3] w-full" />
            <span className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-midnight">{r.tag}</span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-display text-2xl">{r.name}</h3>
            <p className="mt-1 text-sm opacity-70">Up to {r.guests} guests · extra person ₹500 / night</p>
            <ul className="mt-4 flex flex-wrap gap-2 text-sm">{r.perks.map((p) => <li key={p} className="rounded-full bg-white/10 px-3 py-1">{p}</li>)}</ul>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-white/5 p-3"><p className="opacity-60">Room only</p><p className="font-display text-xl">{inr(r.ep)}</p></div>
              <div className="rounded-2xl bg-white/5 p-3"><p className="opacity-60">With breakfast</p><p className="font-display text-xl text-gold">{inr(r.cp)}</p></div>
            </div>
            <p className="mt-2 text-xs opacity-60">per night · taxes extra</p>
            <div className="mt-auto flex flex-col gap-3 pt-6">
              <button onClick={() => { choose(r.id); router.push('/#planner'); }} className="btn-gold w-full">Select &amp; plan my trip</button>
              <button onClick={() => { choose(r.id); document.getElementById('book-room')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-ghost w-full">
                {trip.roomId === r.id ? '✔ Selected · enquire now' : 'Enquire about this room'}
              </button>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
