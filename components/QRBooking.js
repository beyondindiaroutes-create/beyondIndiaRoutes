'use client';

import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import BookingForm from './BookingForm';
import { BUSINESS } from '@/lib/data';

function buildWhatsAppLink(phone, text) {
  const digits = String(phone || '').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export default function QRBooking() {
  const [plannerUrl, setPlannerUrl] = useState('');

  useEffect(() => {
    const targetUrl = `${window.location.origin}/#planner`;
    queueMicrotask(() => setPlannerUrl(targetUrl));
  }, []);

  const waLink = buildWhatsAppLink(BUSINESS.whatsapp, 'Hello, I want to plan a Bihar trip.');

  return (
    <section id="book" className="section">
      <div className="relative overflow-hidden rounded-[2rem] border border-[#c7a66a]/25 bg-[#102a27] px-6 py-10 text-white shadow-[0_32px_90px_rgba(16,42,39,0.22)] sm:px-10 lg:px-14 lg:py-14">
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#c7a66a]/10 blur-3xl" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <p className="inline-flex rounded-full border border-[#d7bd86]/30 bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e7d5ab]">Book in 60 seconds</p>
            <h2 className="mt-5 font-display text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl">Your Bihar journey,<br className="hidden sm:block" /> thoughtfully planned.</h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/65 lg:mx-0 lg:text-base">Scan to open your trip planner, or share your details and let our local team take it from here.</p>
            <div className="mx-auto mt-7 flex max-w-lg items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-left lg:mx-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c7a66a]/15 text-xs font-bold text-[#e7d5ab]">24/7</span>
              <span><span className="block text-sm font-semibold text-white">Here whenever you need us</span><span className="mt-1 block text-xs text-white/55">We usually reply within the hour.</span></span>
            </div>
            <div className="mx-auto mt-8 inline-block rounded-[1.75rem] border border-white/15 bg-white p-4 shadow-[0_20px_55px_rgba(0,0,0,0.28)] lg:mx-0">
              <div className="flex h-[222px] w-[222px] items-center justify-center rounded-2xl bg-[#fbfaf6] p-4">
                {plannerUrl ? <QRCodeSVG value={plannerUrl} size={190} fgColor="#102A27" bgColor="#FFFFFF" level="M" /> : <div className="h-[190px] w-[190px] animate-pulse rounded-xl bg-stone-200" />}
              </div>
              <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-[#102a27]/65">{plannerUrl ? 'Scan to open the trip planner' : 'Preparing QR code...'}</p>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#d7bd86]/70 hover:bg-white/10" href={`tel:${BUSINESS.phone.replace(/[^+\d]/g, '')}`}>Call our team</a>
              <a className="inline-flex items-center justify-center rounded-full bg-[#c7a66a] px-5 py-3 text-sm font-semibold text-[#102a27] transition hover:bg-[#dfc58e]" href={waLink} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </div>
          </div>
          {/* Light card: override the section's white text so the form is readable */}
          <div className="rounded-[1.75rem] bg-[#fbfaf6] p-1.5 text-[#102a27] shadow-[0_24px_70px_rgba(0,0,0,0.2)] [&>*]:!text-[#102a27] [&_h3]:!text-[#102a27] [&_a.underline]:!text-[#7a5c24]">
            <BookingForm id="book-form" title="Tell us about your trip" />
          </div>
        </div>
      </div>
    </section>
  );
}
