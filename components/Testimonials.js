'use client';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '@/lib/data';

export default function Testimonials() {
  return (
    <section className="section">
      <p className="eyebrow text-center">Voices from the path</p>
      <h2 className="h2 mt-3 text-center">Travellers who left with peace — and photos</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <motion.figure key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="glass rounded-3xl border-t-2 border-t-gold/70 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10">
            <div className="text-gold">★★★★★</div>
            <blockquote className="mt-3 opacity-90">“{t.text}”</blockquote>
            <figcaption className="mt-5 text-sm"><b>{t.name}</b><span className="opacity-60"> · {t.from}</span></figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
