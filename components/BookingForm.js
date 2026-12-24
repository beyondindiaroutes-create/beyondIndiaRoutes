'use client';
import { useState } from 'react';
import { useTrip } from '@/lib/TripContext';
import { calcTrip, inr } from '@/lib/pricing';
import { BUSINESS } from '@/lib/data';

// Frontend-only booking: every request is (1) saved as a row in Google Sheets and (2) sent to our WhatsApp.
// Sheets URL = Google Apps Script web app, see google-sheets-setup/Code.gs and README.
// Paste the Google Apps Script /exec URL here to enable spreadsheet submissions.
const SHEETS = '';

export default function BookingForm({ id, title = 'Your details' }) {
  const { trip } = useTrip();
  const q = calcTrip(trip);
  const [f, setF] = useState({ name: '', phone: '', email: '', travelDate: '', departureDate: '', message: '' });
  const [state, setState] = useState({ err: '', ref: '', wa: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  function submit(e) {
    e.preventDefault();
    if (f.name.trim().length < 2) return setState({ err: 'Please enter your name.', ref: '', wa: '' });
    if (!/^[+\d][\d\s-]{7,17}$/.test(f.phone.trim())) return setState({ err: 'Please enter a valid phone number.', ref: '', wa: '' });
    // Dates are YYYY-MM-DD strings, so they compare correctly as text
    if (f.travelDate && f.departureDate && f.departureDate < f.travelDate) {
      return setState({ err: 'Departure date cannot be before the travel date.', ref: '', wa: '' });
    }

    const ref = Date.now().toString(36).slice(-6).toUpperCase();
    const lines = [
      `New ${q.sites.length ? 'booking request' : 'enquiry'} #${ref}`,
      `Name: ${f.name.trim()}`,
      `Phone: ${f.phone.trim()}`,
      f.email && `Email: ${f.email.trim()}`,
      f.travelDate && `Travel date: ${f.travelDate}`,
      f.departureDate && `Departure date: ${f.departureDate}`,
      q.sites.length ? `Sites: ${q.sites.map((s) => s.name).join(', ')}` : '',
      `Pickup: ${q.pickup.name}`,
      `Vehicle: ${q.vehicle.name} (${trip.travellers} travellers)`,
      `Stay: ${trip.nights} night(s) · ${q.room.name}`,
      `Extras: ${[trip.meals && 'Meals', trip.guide && 'Guide'].filter(Boolean).join(', ') || 'None'}`,
      `Distance: ${q.km} km · Estimate: ${inr(q.total)}`,
      f.message && `Message: ${f.message.trim()}`,
    ].filter(Boolean);
    const text = lines.join('\n');
    // wa.me needs digits only (no +, spaces or dashes)
    const wa = `https://wa.me/${BUSINESS.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

    window.open(wa, '_blank', 'noopener'); // opened inside the click so browsers allow it

    if (SHEETS) {
      // Departure date is also added to the message, so it is saved even if the sheet has no column for it
      const sheetMessage = [f.departureDate && `Departure date: ${f.departureDate}`, f.message.trim()].filter(Boolean).join(' | ');
      fetch(SHEETS, {
        method: 'POST',
        mode: 'no-cors', // Apps Script has no CORS headers; the row is still written
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          ref, type: q.sites.length ? 'booking' : 'enquiry', status: 'new',
          name: f.name.trim(), phone: f.phone.trim(), email: f.email.trim(), travelDate: f.travelDate, departureDate: f.departureDate, message: sheetMessage,
          trip: {
            pickup: q.pickup.name, sites: q.sites.map((x) => x.name), vehicle: q.vehicle.name, travellers: trip.travellers,
            nights: trip.nights, room: q.room.name, meals: trip.meals, guide: trip.guide, km: q.km, estimate: q.total,
          },
        }),
      }).catch(() => {});
    }
    setState({ err: '', ref, wa });
  }

  if (state.ref)
    return (
      <div id={id} className="glass-strong rounded-3xl p-8 text-center">
        <div className="text-5xl">🙏</div>
        <h3 className="mt-3 font-display text-2xl">Thank you, {f.name.split(' ')[0]}!</h3>
        <p className="mt-2 opacity-80">Your request <b className="text-gold">#{state.ref}</b> is ready. Send the WhatsApp message that just opened and we’ll confirm availability and the final price shortly.</p>
        <a href={state.wa} target="_blank" rel="noreferrer" className="btn-gold mt-5">Open WhatsApp again</a>
      </div>
    );

  return (
    <form id={id} onSubmit={submit} className="glass-strong space-y-4 rounded-3xl p-6 md:p-8">
      <h3 className="font-display text-2xl">{title}</h3>
      <div className="rounded-2xl bg-white/5 p-3 text-sm">
        {q.sites.length ? (
          <>
            <b>{q.sites.length} site{q.sites.length > 1 ? 's' : ''}:</b> {q.sites.map((s) => s.name.split(' · ')[0]).join(', ')}
            <br /><span className="opacity-70">{q.pickup.name} · {q.vehicle.name} · {trip.nights} night(s) · est. </span><b className="text-gold">{inr(q.total)}</b>
          </>
        ) : <span className="opacity-70">No sites selected yet — you can still send a general enquiry, or <a href="#planner" className="text-gold underline">plan your route</a>.</span>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className="input" placeholder="Full name *" required value={f.name} onChange={set('name')} />
        <input className="input" placeholder="Phone / WhatsApp *" required value={f.phone} onChange={set('phone')} />
        <label className="block text-xs">
          <span className="mb-1 block opacity-70">Arrival date</span>
          <input className="input" type="date" value={f.travelDate} onChange={set('travelDate')} />
        </label>
        <label className="block text-xs">
          <span className="mb-1 block opacity-70">Departure date</span>
          <input className="input" type="date" min={f.travelDate || undefined} value={f.departureDate} onChange={set('departureDate')} />
        </label>
        <input className="input sm:col-span-2" type="email" placeholder="Email (optional)" value={f.email} onChange={set('email')} />
      </div>
      <textarea className="input min-h-[90px]" placeholder="Anything we should know? (flight time, special requests)" value={f.message} onChange={set('message')} />
      {state.err && <p className="rounded-xl bg-red-500/20 p-3 text-sm">{state.err}</p>}
      <button className="btn-gold w-full">Send booking request on WhatsApp</button>
      <p className="text-center text-xs opacity-60">Not a confirmed booking until our team approves it. No payment taken here.</p>
    </form>
  );
}