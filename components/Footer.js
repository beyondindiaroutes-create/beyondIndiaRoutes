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
      if (!win) {
        window.location.href = waHref;
      }
    }
  };

  return (
    <footer className="mt-10 border-t border-white/10">
      <div className="glass mx-auto grid max-w-7xl gap-10 rounded-t-[2rem] px-6 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl">
            <span className="text-gold">☸</span> {BUSINESS.name}
          </p>
          <p className="mt-3 max-w-md text-sm opacity-70">
            {BUSINESS.tagline}. Pickup, sacred sites, lodging, meals and departure — planned around you.
          </p>
        </div>
        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-3 space-y-2 text-sm opacity-80">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/rooms">Rooms</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Contact</p>
          <ul className="mt-3 space-y-2 text-sm opacity-80">
            <li>
              <a href={`tel:${BUSINESS.phone.replace(/[^+\d]/g, '')}`}>
                {BUSINESS.phone}
              </a>
            </li>
            <li>
              <a
                href={waHref}
                onClick={handleWhatsAppClick}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
            </li>
            <li>{BUSINESS.email}</li>
            <li>{BUSINESS.address}</li>
          </ul>
        </div>
      </div>
      <p className="py-5 text-center text-xs opacity-50">
        © {new Date().getFullYear()} {BUSINESS.name}. Prices are estimates; bookings are confirmed by our team.
      </p>
    </footer>
  );
}