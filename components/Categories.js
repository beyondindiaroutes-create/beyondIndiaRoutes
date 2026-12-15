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
            whileHover={{ y: -8 }} className="glass rounded-3xl p-5 text-center">
            <div className="text-4xl">{c.icon}</div>
            <h3 className="mt-3 font-display text-lg">{c.title}</h3>
            <p className="mt-1 text-xs opacity-70">{c.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
