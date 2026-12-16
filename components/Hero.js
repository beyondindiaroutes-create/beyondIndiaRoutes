
'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { SLIDES } from '@/lib/data';

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setI((current) => (current + 1) % SLIDES.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[i];

  return (
    <section className="relative isolate overflow-hidden bg-midnight md:min-h-[min(680px,calc(100svh-5rem))]">

      {/* Background image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`background-${i}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 -z-10"
        >
          <Image
  src={`/images/${slide.img}.jpg`}
  alt={slide.title}
  fill
  priority={i === 0}
  sizes="100vw"
  className={`object-cover opacity-50 ${
    slide.img === 'hero-buddha' ? 'object-top' : 'object-center'
  }`}
/>
        </motion.div>
      </AnimatePresence>

      {/* Background overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#14232e]/95 via-[#1b2d39]/70 to-[#1b2d39]/25" />

      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-midnight to-transparent" />

      <div className="pointer-events-none absolute -left-20 top-10 -z-10 h-72 w-72 animate-float rounded-full bg-gold/15 blur-3xl" />

      <div className="pointer-events-none absolute -right-10 bottom-0 -z-10 h-80 w-80 animate-float rounded-full bg-sky-200/20 blur-3xl [animation-delay:2s]" />

      {/* Hero content */}
      <div className="relative mx-auto grid max-w-7xl items-center gap-7 px-5 pb-10 pt-10 sm:gap-9 sm:py-12 md:min-h-[min(680px,calc(100svh-5rem))] md:grid-cols-[1.05fr_.8fr] md:gap-12 md:py-10">

        {/* Left content */}
        <div className="relative z-10 text-white">

          <p className="eyebrow">
            Bodh Gaya | Rajgir | Nalanda | Pawapuri
          </p>

          <h1 className="mt-4 max-w-2xl font-display text-5xl font-medium leading-[0.96] tracking-tight sm:text-6xl md:text-7xl">
            A quieter way to discover{' '}
            <span className="bg-gradient-to-r from-gold to-amber-100 bg-clip-text text-transparent">
              Bihar
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
            Gaya airport pickup, sacred sites, a peaceful stay and a relaxed
            departure, thoughtfully brought together in one unhurried journey.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="#planner" className="btn-gold">
              Plan my trip {"\u2192"}
            </Link>

            <Link href="/rooms" className="btn-ghost">
              Explore our stays
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/75 sm:text-sm">
            <span>{"\u2713"} Instant estimate</span>
            <span>{"\u2713"} Local expert guides</span>
            <span>{"\u2713"} 24/7 support</span>
          </div>
        </div>

        {/* Featured image card */}
        <div className="relative z-10">

          <AnimatePresence mode="wait">
            <motion.div
              key={`card-${i}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto flex aspect-[16/10] max-h-[250px] w-full max-w-[440px] flex-col justify-end overflow-hidden rounded-[1.75rem] border border-white/30 p-5 shadow-2xl shadow-black/40 sm:max-h-[300px] sm:rounded-[2rem] sm:p-7 md:aspect-[4/5] md:max-h-[430px] md:rounded-[2.5rem] md:p-9"
            >

              <Image
                src={`/images/${slide.img}.jpg`}
                alt={`${slide.title} - ${slide.caption}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/20 to-transparent" />

              <div className="absolute right-6 top-6 z-10 text-5xl text-white opacity-60">
                ✦
              </div>

              <div className="relative z-10 text-white">
                <p className="eyebrow">A moment to remember</p>

                <h2 className="mt-2 font-display text-3xl">
                  {slide.title}
                </h2>

                <p className="mt-2 opacity-85">
                  {slide.caption}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider indicators */}
          <div className="mt-3 flex justify-center gap-2 md:mt-4">
            {SLIDES.map((item, index) => (
              <button
                key={item.img}
                onClick={() => setI(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-current={i === index ? 'true' : undefined}
                className={`h-2 rounded-full transition-all ${
                  i === index
                    ? 'w-8 bg-gold'
                    : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
