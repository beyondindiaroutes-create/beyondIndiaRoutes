'use client';
import Link from 'next/link';
import { useState } from 'react';
import { BUSINESS } from '@/lib/data';

const links = [
  ['/', 'Home'],
  ['/rooms', 'Rooms'],
  ['/gallery', 'Gallery'],
  ['/about', 'About Us'],
  ['/contact', 'Contact Us'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3">
        <Link href="/" className="font-display text-xl font-semibold">
          <span className="text-gold">☸</span> {BUSINESS.name}
        </Link>
        <ul className="hidden items-center gap-7 text-sm md:flex">
          {links.map(([h, l]) => (
            <li key={h}><Link href={h} className="opacity-80 transition hover:text-gold hover:opacity-100">{l}</Link></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link href="/#planner" className="btn-gold !px-5 !py-2 text-sm">Plan &amp; Book</Link>
          <button className="md:hidden text-2xl px-2" onClick={() => setOpen(!open)} aria-label="Menu">{open ? '✕' : '☰'}</button>
        </div>
      </nav>
      {open && (
        <div className="glass-strong mx-auto mt-2 max-w-7xl rounded-3xl p-5 md:hidden">
          {links.map(([h, l]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} className="block py-2 text-lg">{l}</Link>
          ))}
        </div>
      )}
    </header>
  );
}
