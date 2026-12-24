'use client';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useTrip } from '@/lib/TripContext';
import { calcTrip, inr, ALL_ROOMS } from '@/lib/pricing';
import { SITES, PICKUPS, VEHICLES, PARTNER_HOTELS, CORRIDORS, HUB } from '@/lib/data';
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

const MAX_TRAVELLERS = 39; // seats in the largest vehicle (Bus)

// Travellers counter with large buttons for phones; the field can be cleared while typing.
function TravellerCounter({ value, onChange }) {
  const [draft, setDraft] = useState(null);
  const set = (n) => onChange(Math.min(MAX_TRAVELLERS, Math.max(1, n)));
  const btn = 'h-11 w-11 shrink-0 touch-manipulation rounded-xl border border-gold text-xl font-bold disabled:opacity-30';
  return (
    <div className="min-w-0 text-xs opacity-80">
      <label htmlFor="travellers">Travellers</label>
      <div className="mt-1 flex items-center gap-2">
        <button type="button" className={btn} aria-label="Remove a traveller" disabled={value <= 1} onClick={() => set(value - 1)}>−</button>
        <input id="travellers" type="text" inputMode="numeric" pattern="[0-9]*"
          className="input min-w-0 flex-1 text-center !text-base"
          value={draft ?? value}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const text = e.target.value.replace(/\D/g, '').slice(0, 2);
            setDraft(text);
            if (+text >= 1) set(+text);
          }}
          onBlur={() => setDraft(null)} />
        <button type="button" className={btn} aria-label="Add a traveller" disabled={value >= MAX_TRAVELLERS} onClick={() => set(value + 1)}>+</button>
      </div>
    </div>
  );
}

export default function TripPlanner() {
  const { trip, patch, toggleSite } = useTrip();
  const q = useMemo(() => calcTrip(trip), [trip]);
  const [preview, setPreview] = useState(null); // site shown in the info card under the map
  const shown = SITES.find((x) => x.id === preview);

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
        <div className="min-w-0 lg:col-span-3">
        <div className="planner-map glass relative aspect-square overflow-hidden rounded-[2rem] sm:aspect-[4/3]">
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
              <button key={s.id} type="button" onClick={() => { toggleSite(s.id); setPreview(s.id); }}
                onMouseEnter={() => setPreview(s.id)} onFocus={() => setPreview(s.id)} aria-label={s.name} aria-pressed={on}
                className="group absolute -translate-x-1/2 -translate-y-1/2 outline-none hover:z-30 focus:z-30" style={{ left: `${s.pos.x}%`, top: `${s.pos.y}%` }}>
                <span className={`relative flex h-7 w-7 items-center sm:h-9 sm:w-9 justify-center rounded-full border text-sm transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-[1.35] group-focus-visible:scale-[1.35] group-active:scale-110 ${on ? 'scale-125 border-gold bg-gold text-midnight shadow-[0_0_0_6px_rgba(199,166,106,0.25)]' : 'glass'}`}>
                  {on ? n : '🛕'}
                </span>
                <span className={`absolute left-1/2 ${s.id === 'mahabodhi' ? 'bottom-full mb-1' : 'top-full mt-1'} -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] sm:text-xs ${on ? 'bg-gold text-midnight' : 'bg-black/40'}`}>
                  {s.name.split(' · ')[0].split(',')[0]}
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

        <div className="glass mt-3 flex min-h-[8.5rem] items-center gap-3 rounded-2xl p-3 text-midnight" aria-live="polite">
          {shown ? (
            <>
              <SiteThumb key={shown.id} site={shown} className="h-24 w-24 shrink-0 rounded-xl sm:w-32" />
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold leading-tight">{shown.name}</p>
                <p className="mt-1 text-xs font-medium text-amber-800">{shown.km} km from Bodh Gaya, {trip.siteIds.includes(shown.id) ? 'added to route' : 'not in route'}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{shown.desc}</p>
              </div>
            </>
          ) : (
            <p className="w-full text-center text-sm text-slate-700">Tap a destination to see its photo and details.</p>
          )}
        </div>
        </div>

        {/* CONTROLS + PRICE */}
        <div className="min-w-0 space-y-5 lg:col-span-2">
          <div className="glass grid grid-cols-1 gap-4 rounded-3xl p-5 sm:grid-cols-2">
            <label className="min-w-0 text-xs opacity-80">Pickup point
              <select className="input mt-1 w-full min-w-0" value={trip.pickupId} onChange={(e) => patch({ pickupId: e.target.value })}>
                {PICKUPS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select></label>
            <label className="min-w-0 text-xs opacity-80">Departure point
              <select className="input mt-1 w-full min-w-0" value={trip.dropId || ''} onChange={(e) => patch({ dropId: e.target.value })}>
                <option value="">Same as pickup</option>
                {PICKUPS.map((p) => <option key={p.id} value={p.id}>{p.id === 'hotel' ? 'Bodh Gaya (hotel drop)' : p.name}</option>)}
              </select></label>
            <label className="min-w-0 text-xs opacity-80">Vehicle
              <select className="input mt-1 w-full min-w-0" value={trip.vehicleId} onChange={(e) => patch({ vehicleId: e.target.value })}>
                {VEHICLES.map((v) => <option key={v.id} value={v.id}>{v.name} ({v.seats} seats)</option>)}
              </select></label>
            <TravellerCounter value={trip.travellers} onChange={(travellers) => patch({ travellers })} />
            <label className="min-w-0 text-xs opacity-80 sm:col-span-2">Hotel nights
              <select className="input mt-1 w-full min-w-0" value={trip.nights} onChange={(e) => patch({ nights: +e.target.value })}>
                {[0, 1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n === 0 ? 'Day trip (no stay)' : `${n} night${n > 1 ? 's' : ''}`}</option>)}
              </select></label>
            <label className="min-w-0 text-xs opacity-80 sm:col-span-2">Hotel and room
              <select className="input mt-1 w-full min-w-0" value={q.room.id} onChange={(e) => patch({ roomId: e.target.value })}>
                {PARTNER_HOTELS.map((h) => (
                  <optgroup key={h.id} label={h.name}>
                    {ALL_ROOMS.filter((r) => r.hotelId === h.id).map((r) => (
                      <option key={r.id} value={r.id}>{r.name} — {inr(trip.plan === 'cp' ? r.cp : r.ep)}/night</option>
                    ))}
                  </optgroup>
                ))}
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
                    className={`group glass relative w-full overflow-hidden rounded-2xl p-4 text-left text-midnight transition [@media(hover:hover)]:hover:-translate-y-1 ${on ? 'ring-2 ring-gold' : ''}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${s.g} opacity-60`} />
                    <SiteThumb site={s} className="!absolute inset-0 scale-110 opacity-0 transition duration-500 [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-black/45 opacity-0 transition duration-500 [@media(hover:hover)]:group-hover:opacity-100" />
                    <div className="relative flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1"><p className="font-display text-midnight transition-colors [@media(hover:hover)]:group-hover:text-white group-focus-visible:text-white">{s.name}</p><p className="mt-1 text-sm leading-relaxed text-slate-700 transition-colors [@media(hover:hover)]:group-hover:text-white group-focus-visible:text-white">{s.desc}</p></div>
                      <div className="w-16 shrink-0 text-right text-xs text-midnight transition-colors [@media(hover:hover)]:group-hover:text-white group-focus-visible:text-white"><p className="text-sm font-semibold text-amber-800 transition-colors [@media(hover:hover)]:group-hover:text-amber-200 group-focus-visible:text-amber-200">{s.km} km</p><p className="text-sm font-semibold">{on ? '✔ Added' : '+ Add'}</p></div>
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