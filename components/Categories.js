'use client';
import { motion } from 'framer-motion';
import { CATEGORIES } from '@/lib/data';

export default function Categories() {
  return (
    <section className="section !pb-10">
      <p className="eyebrow text-center">Everything included in one plan</p>
      <h2 className="h2 mt-3 text-center">From pickup to departure</h2>
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((c, i) => (
          <motion.div key={c.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
            whileHover={{ y: -6 }} className="glass group rounded-3xl p-5 text-center transition duration-300 hover:border-gold/40 hover:shadow-xl hover:shadow-slate-900/10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-3xl shadow-sm ring-1 ring-gold/20 transition duration-300 group-hover:scale-105 group-hover:bg-amber-100">{c.icon}</div>
            <h3 className="mt-4 font-display text-xl font-semibold">{c.title}</h3>
            <p className="mt-1 text-xs leading-5 text-slate-600">{c.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
