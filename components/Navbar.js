'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav className="glass-strong mx-auto flex max-w-7xl items-center justify-between rounded-full !border-white/70 !bg-white/90 px-4 py-2.5 shadow-[0_12px_40px_rgba(38,55,68,0.12)] sm:px-6 sm:py-3">
        <Link href="/" className="group flex min-w-0 items-center gap-3" aria-label={`${BUSINESS.name} home`}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-midnight text-lg text-gold shadow-inner ring-1 ring-gold/40 transition duration-300 group-hover:rotate-12 group-hover:scale-105" aria-hidden="true">
            {'\u2638'}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-lg font-semibold leading-5 tracking-wide text-midnight sm:text-xl">{BUSINESS.name}</span>
            <span className="mt-0.5 hidden text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-500 sm:block">Journeys with meaning</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? 'page' : undefined}
                className={`group relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors lg:px-4 ${pathname === href ? 'bg-amber-50 text-midnight' : 'text-slate-600 hover:bg-amber-50/80 hover:text-midnight'}`}
              >
                {label}
                <span className={`absolute inset-x-4 bottom-1 h-px origin-left bg-gold transition-transform duration-300 ${pathname === href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <Link href="/#planner" className="btn-gold !px-4 !py-2 text-xs shadow-[0_5px_18px_rgba(199,166,106,0.28)] sm:!px-5 sm:text-sm">
            <span className="hidden sm:inline">Plan your journey</span>
            <span className="sm:hidden">Plan trip</span>
            <span aria-hidden="true">{'\u2192'}</span>
          </Link>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-xl text-midnight transition hover:border-gold/60 hover:bg-amber-50 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? '\u00d7' : '\u2630'}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-navigation" className="glass-strong mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl !bg-white/95 p-3 shadow-[0_18px_50px_rgba(38,55,68,0.16)] md:hidden">
          {links.map(([href, label], index) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between rounded-2xl px-4 py-3 font-medium transition hover:bg-amber-50 ${pathname === href ? 'bg-amber-50 text-midnight' : 'text-slate-600'} ${index ? 'border-t border-slate-100' : ''}`}
            >
              {label}<span aria-hidden="true" className="text-gold">{'\u2192'}</span>
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
