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

  const waLink = buildWhatsAppLink(
    BUSINESS.whatsapp,
    'Hello, I want to plan a Bihar trip.'
  );

  return (
    <section id="book" className="section">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <p className="eyebrow">Book in 60 seconds</p>
          <h2 className="h2 mt-3">Scan to plan on your phone</h2>
          <p className="mt-3 opacity-75">
            Scan the code to open the planner, or send the form — we reply within the hour, 24/7.
          </p>

          <div className="glass mx-auto mt-8 inline-block rounded-3xl p-5 lg:mx-0">
            <div className="flex h-[222px] w-[222px] items-center justify-center rounded-2xl bg-white p-4">
              {plannerUrl ? (
                <QRCodeSVG
                  value={plannerUrl}
                  size={190}
                  fgColor="#102A27"
                  bgColor="#FFFFFF"
                  level="M"
                />
              ) : (
                <div className="h-[190px] w-[190px] animate-pulse rounded-xl bg-stone-200" />
              )}
            </div>
            <p className="mt-3 text-center text-xs opacity-70">
              {plannerUrl ? 'Scan to open the trip planner' : 'Preparing QR code...'}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              className="btn-ghost"
              href={`tel:${BUSINESS.phone.replace(/[^+\d]/g, '')}`}
            >
              📞 Call
            </a>
            <a
              className="btn-ghost"
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>

        <BookingForm id="book-form" title="Inquiry / Booking" />
      </div>
    </section>
  );
}