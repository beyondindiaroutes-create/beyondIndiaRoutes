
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
    <section className="relative isolate min-h-[88vh] overflow-hidden bg-midnight">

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
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight/95 via-midnight/65 to-midnight/25" />

      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-midnight to-transparent" />

      <div className="pointer-events-none absolute -left-20 top-10 -z-10 h-72 w-72 animate-float rounded-full bg-gold/15 blur-3xl" />

      <div className="pointer-events-none absolute -right-10 bottom-0 -z-10 h-80 w-80 animate-float rounded-full bg-emerald-300/15 blur-3xl [animation-delay:2s]" />

      {/* Hero content */}
      <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2">

        {/* Left content */}
        <div className="relative z-10 text-white">

          <p className="eyebrow">
            Bodh Gaya · Rajgir · Nalanda · Pawapuri
          </p>

          <h1 className="mt-5 font-display text-5xl font-medium leading-[1.08] tracking-tight md:text-7xl">
            Walk where the{' '}
            <span className="bg-gradient-to-r from-gold to-amber-100 bg-clip-text text-transparent">
              Buddha walked
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed opacity-85">
            Plan a calm, unhurried Bihar pilgrimage: Gaya airport pickup,
            sacred sites, a peaceful stay and a relaxed departure. Tap
            the sites you want and watch the price update.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="#planner" className="btn-gold">
              Plan my trip →
            </Link>

            <Link href="/rooms" className="btn-ghost">
              See our rooms
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm opacity-80">
            <span>✔ Instant estimate</span>
            <span>✔ Local expert guides</span>
            <span>✔ 24/7 support</span>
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
              className="glass relative flex aspect-[4/5] max-h-[560px] flex-col justify-end overflow-hidden rounded-[2rem] p-8"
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
                ☸
              </div>

              <div className="relative z-10 text-white">
                <p className="eyebrow">Featured destination</p>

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
          <div className="mt-5 flex justify-center gap-2">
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
