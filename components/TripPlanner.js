'use client';
import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTrip } from '@/lib/TripContext';
import { calcTrip, inr } from '@/lib/pricing';
import { SITES, PICKUPS, VEHICLES, ROOMS, CORRIDORS, HUB } from '@/lib/data';
import AnimatedNumber from './AnimatedNumber';
import { useImages } from '@/lib/images';

// Image for a tourist spot: tries /public/sites/<id>.jpg, then the bundled <id>.svg, else the gradient shows.
function SiteThumb({ site, className = '' }) {
  const { siteImg } = useImages();
  return (
    <span className={`relative block overflow-hidden bg-gradient-to-br ${site.g} ${className}`}>
      <span className="absolute inset-0 flex items-center justify-center text-4xl opacity-70">🛕</span>
      <img
        src={siteImg(site.id) || `/sites/${site.id}.jpg`}
        alt={site.name}
        className="kenburns absolute inset-0 h-full w-full object-cover"
        onError={(e) => {
          const t = e.currentTarget;
          if (!t.dataset.f) { t.dataset.f = '1'; t.src = `/sites/${site.id}.svg`; }
          else t.style.display = 'none';
        }}
      />
    </span>
  );
}

export default function TripPlanner() {
  const { trip, patch, toggleSite } = useTrip();
  const q = useMemo(() => calcTrip(trip), [trip]);

  // visiting order: nearest first, so the route reads naturally from Bodh Gaya
  const ordered = [...q.sites].sort((a, b) => a.km - b.km);
  const last = SITES.find((s) => s.id === trip.lastSite);
  const car = last ? last.pos : HUB;
  const pts = [HUB, ...ordered.map((s) => s.pos), ...(ordered.length ? [HUB] : [])];

  return (
    <section id="planner" className="section">
      <p className="eyebrow">Interactive trip planner</p>
      <h2 className="h2 mt-3 max-w-2xl">Tap the sacred sites. Watch the car go. See the price.</h2>

      <div className="mt-12 grid gap-8 lg:grid-cols-5">
        {/* MAP */}
        <div className="planner-map glass relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:col-span-3">
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(52,87,67,.18) 1px, transparent 0)', backgroundSize: '26px 26px' }} />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {pts.length > 2 && (
              <motion.polyline key={pts.map((p) => p.x + ',' + p.y).join('|')} points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none" stroke="#C7A66A" strokeWidth="0.6" strokeDasharray="1.5 1.5" vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
            )}
          </svg>

          {/* hub */}
          <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}>
            <div className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-midnight shadow-lg">Bodh Gaya • Base</div>
          </div>

          {SITES.map((s) => {
            const on = trip.siteIds.includes(s.id);
            const n = ordered.findIndex((x) => x.id === s.id) + 1;
            return (
              <button key={s.id} onClick={() => toggleSite(s.id)} title={s.name}
                className="group absolute -translate-x-1/2 -translate-y-1/2 outline-none hover:z-30 focus:z-30" style={{ left: `${s.pos.x}%`, top: `${s.pos.y}%` }}>
                <span className={`relative flex h-9 w-9 items-center justify-center rounded-full border text-sm transition-transform duration-300 ease-out group-hover:scale-[1.5] group-focus-visible:scale-[1.5] group-active:scale-[1.7] ${on ? 'scale-125 border-gold bg-gold text-midnight shadow-[0_0_0_6px_rgba(199,166,106,0.25)]' : 'glass'}`}>
                  {on ? n : '🛕'}
                </span>
                <span className={`absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-xs ${on ? 'bg-gold text-midnight' : 'bg-black/40'}`}>
                  {s.name.split(' · ')[0].split(',')[0]}
                </span>
                <span className={`pointer-events-none absolute z-30 w-48 scale-90 opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus:scale-100 group-focus:opacity-100 ${s.pos.y < 30 ? 'top-full mt-8 origin-top' : 'bottom-full mb-3 origin-bottom'} ${s.pos.x > 75 ? 'right-0' : s.pos.x < 25 ? 'left-0' : 'left-1/2 -translate-x-1/2'}`}>
                  <span className="glass-strong block overflow-hidden rounded-2xl text-left text-midnight shadow-2xl">
                    <SiteThumb site={s} className="h-28 w-full" />
                    <span className="block p-3">
                      <span className="block font-display text-sm font-semibold leading-tight text-midnight">{s.name}</span>
                      <span className="mt-1 block text-xs font-medium text-amber-800">{s.km} km from Bodh Gaya</span>
                      <span className="mt-2 block whitespace-normal text-xs leading-relaxed text-slate-700">{s.desc}</span>
                    </span>
                  </span>
                </span>
              </button>
            );
          })}

          {/* the car */}
          <motion.div className="pointer-events-none absolute z-10 text-3xl drop-shadow-[0_6px_6px_rgba(0,0,0,.5)]"
            animate={{ left: `${car.x}%`, top: `${car.y}%` }} transition={{ type: 'spring', stiffness: 40, damping: 12 }}
            style={{ x: '-50%', y: '-130%' }}>
            <motion.span key={trip.lastSite || 'hub'} initial={{ scale: 1 }} animate={{ scale: [1, 1.3, 1] }} transition={{ delay: 0.9, duration: 0.4 }} className="block">
              {q.vehicle.icon}
            </motion.span>
          </motion.div>
          <p className="absolute bottom-3 left-4 text-xs opacity-70">Tap a site to add it to your route</p>
        </div>

        {/* CONTROLS + PRICE */}
        <div className="space-y-5 lg:col-span-2">
          <div className="glass grid gap-4 rounded-3xl p-5 sm:grid-cols-2">
            <label className="text-xs opacity-80">Pickup point
              <select className="input mt-1" value={trip.pickupId} onChange={(e) => patch({ pickupId: e.target.value })}>
                {PICKUPS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select></label>
            <label className="text-xs opacity-80">Vehicle
              <select className="input mt-1" value={trip.vehicleId} onChange={(e) => patch({ vehicleId: e.target.value })}>
                {VEHICLES.map((v) => <option key={v.id} value={v.id}>{v.name} ({v.seats} seats)</option>)}
              </select></label>
            <label className="text-xs opacity-80">Travellers
              <input type="number" min="1" max="30" className="input mt-1" value={trip.travellers} onChange={(e) => patch({ travellers: Math.max(1, +e.target.value || 1) })} /></label>
            <label className="text-xs opacity-80">Hotel nights
              <select className="input mt-1" value={trip.nights} onChange={(e) => patch({ nights: +e.target.value })}>
                {[0, 1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n === 0 ? 'Day trip (no stay)' : `${n} night${n > 1 ? 's' : ''}`}</option>)}
              </select></label>
            <label className="text-xs opacity-80 sm:col-span-2">Room (Hotel Orchid)
              <select className="input mt-1" value={trip.roomId} onChange={(e) => patch({ roomId: e.target.value })}>
                {ROOMS.map((r) => <option key={r.id} value={r.id}>{r.name} — {inr(trip.plan === 'cp' ? r.cp : r.ep)}/night</option>)}
              </select></label>
            <div className="flex flex-wrap gap-4 text-sm sm:col-span-2">
              <label className="flex items-center gap-2"><input type="checkbox" checked={trip.plan === 'cp'} onChange={(e) => patch({ plan: e.target.checked ? 'cp' : 'ep' })} /> Room with breakfast</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={trip.meals} onChange={(e) => patch({ meals: e.target.checked })} /> Veg meal plan</label>
              <label className="flex items-center gap-2"><input type="checkbox" checked={trip.guide} onChange={(e) => patch({ guide: e.target.checked })} /> Local guide</label>
            </div>
          </div>

          <motion.div layout className="glass-strong rounded-3xl p-6">
            <p className="eyebrow">Your estimated total</p>
            <p className="mt-2 font-display text-5xl text-gold"><AnimatedNumber value={q.total} /></p>
            <p className="text-xs opacity-60">{q.km} km driven · {q.days} day{q.days > 1 ? 's' : ''} · taxes extra</p>
            <dl className="mt-4 space-y-1.5 text-sm">
              {[['Transport & driver', q.transport], ['Lodging' + (q.rooms ? ` (${q.rooms} room${q.rooms > 1 ? 's' : ''})` : ''), q.stay], ['Meals', q.meals], ['Guide', q.guide]].map(([k, v]) => (
                <div key={k} className="flex justify-between"><dt className="opacity-70">{k}</dt><dd><AnimatedNumber value={v} /></dd></div>
              ))}
            </dl>
            {q.overCapacity && <p className="mt-3 rounded-xl bg-amber-500/20 p-2 text-xs">⚠ {trip.travellers} travellers won’t fit in a {q.vehicle.name} ({q.vehicle.seats} seats). Choose a larger vehicle.</p>}
            <a href="#details" className="btn-gold mt-5 w-full">Continue to book →</a>
          </motion.div>
        </div>
      </div>

      {/* site list: accessible alternative to the map */}
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {Object.entries(CORRIDORS).map(([c, label]) => (
          <div key={c}>
            <p className="eyebrow mb-3">{label}</p>
            <div className="space-y-3">
              {SITES.filter((s) => s.corridor === c).map((s) => {
                const on = trip.siteIds.includes(s.id);
                return (
                  <button key={s.id} onClick={() => toggleSite(s.id)}
                    className={`group glass relative w-full overflow-hidden rounded-2xl p-4 text-left text-midnight transition hover:-translate-y-1 ${on ? 'ring-2 ring-gold' : ''}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${s.g} opacity-60`} />
                    <SiteThumb site={s} className="!absolute inset-0 scale-110 opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-black/45 opacity-0 transition duration-500 group-hover:opacity-100" />
                    <div className="relative flex items-start justify-between gap-3">
                      <div><p className="font-display text-midnight transition-colors group-hover:text-white group-focus-visible:text-white">{s.name}</p><p className="mt-1 text-sm leading-relaxed text-slate-700 transition-colors group-hover:text-white group-focus-visible:text-white">{s.desc}</p></div>
                      <div className="shrink-0 text-right text-xs text-midnight transition-colors group-hover:text-white group-focus-visible:text-white"><p className="text-sm font-semibold text-amber-800 transition-colors group-hover:text-amber-200 group-focus-visible:text-amber-200">{s.km} km</p><p className="text-sm font-semibold">{on ? '✔ Added' : '+ Add'}</p></div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs opacity-50">Distances are approximate road km from Bodh Gaya. Final price is confirmed by our team after your request.</p>
    </section>
  );
}
