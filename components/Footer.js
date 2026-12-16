'use client';

import Link from 'next/link';
import { BUSINESS } from '@/lib/data';

function toWhatsAppDigits(num) {
  return String(num || '').replace(/\D/g, '');
}

export default function Footer() {
  const waDigits = toWhatsAppDigits(BUSINESS.whatsapp);
  const waMessage = 'Hello, I would like to inquire about a Bihar trip.';
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(waMessage)}`
    : '/contact';

  const handleWhatsAppClick = (e) => {
    if (!waDigits) return;
    e.preventDefault();

    const isMobile =
      typeof navigator !== 'undefined' &&
      /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );

    if (isMobile) {
      window.location.href = waHref;
    } else {
      const win = window.open(waHref, '_blank', 'noopener,noreferrer');
      if (!win) window.location.href = waHref;
    }
  };

  return (
    <footer className="mt-16 border-t-4 border-gold/70 bg-midnight text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
        <div className="sm:col-span-2">
          <p className="font-display text-2xl font-semibold">
            <span className="mr-2 text-gold">☸</span>{BUSINESS.name}
          </p>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/75">
            Thoughtful journeys through Bodh Gaya and Bihar’s sacred heritage, planned around your pace.
          </p>
          <a href={waHref} onClick={handleWhatsAppClick} target="_blank" rel="noopener noreferrer" className="btn-gold mt-6 !px-5 !py-2.5 text-sm">
            Plan your journey <span aria-hidden="true">→</span>
          </a>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li><Link className="transition hover:text-white" href="/">Home</Link></li>
            <li><Link className="transition hover:text-white" href="/rooms">Rooms</Link></li>
            <li><Link className="transition hover:text-white" href="/gallery">Gallery</Link></li>
            <li><Link className="transition hover:text-white" href="/about">About us</Link></li>
            <li><Link className="transition hover:text-white" href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Get in touch</h2>
          <ul className="mt-4 space-y-3 break-words text-sm text-white/75">
            <li><a className="transition hover:text-white" href={`tel:${BUSINESS.phone.replace(/[^+\d]/g, '')}`}>{BUSINESS.phone}</a></li>
            <li><a className="transition hover:text-white" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
            <li><a className="transition hover:text-white" href={waHref} onClick={handleWhatsAppClick} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
            <li className="leading-6">{BUSINESS.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-6 py-5 text-xs text-white/55">
          © {new Date().getFullYear()} {BUSINESS.name}<span className="mx-2 text-gold">·</span>Prices are estimates; bookings are confirmed by our team.
        </p>
      </div>
    </footer>
  );
}
