'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GALLERY } from '@/lib/data';
import { useImages, optimize } from '@/lib/images';

// Drop your own photos in /public/gallery using the filenames from lib/data.js (GALLERY).
// Until a photo exists, a tasteful gradient tile is shown.
export default function GalleryGrid({ limit }) {
  const { gallery } = useImages();
  const all = [...gallery.map((i) => ({ url: optimize(i.url, 900), cap: i.caption || 'Photo', cat: i.category || 'Bodh Gaya' })), ...GALLERY];
  const cats = ['All', ...new Set(all.map((g) => g.cat))];
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(null);
  const items = all.filter((g) => cat === 'All' || g.cat === cat).slice(0, limit || 99);
  const hues = ['from-amber-500/50 to-orange-900/60', 'from-emerald-500/50 to-teal-900/60', 'from-rose-500/40 to-purple-900/60', 'from-sky-500/40 to-indigo-900/60'];
  return (
    <div>
      {!limit && (
        <div className="mb-8 flex flex-wrap gap-2">
          {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2 text-sm ${c === cat ? 'bg-gold text-midnight' : 'glass'}`}>{c}</button>)}
        </div>
      )}
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {items.map((g, i) => (
          <motion.button layout key={g.url || g.file} onClick={() => setOpen(g)} whileHover={{ scale: 1.02 }}
            className={`glass relative block w-full overflow-hidden rounded-2xl bg-gradient-to-br ${hues[i % 4]} ${i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'}`}>
            <img src={g.url || `/gallery/${g.file}`} alt={g.cap} loading="lazy" className="absolute inset-0 h-full w-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-sm">{g.cap}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-6 backdrop-blur-md">
            <div className="glass max-w-3xl rounded-3xl p-3 text-center">
              <div className="flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br from-forest to-midnight">
                <img src={open.url || `/gallery/${open.file}`} alt={open.cap} className="max-h-[70vh] rounded-2xl object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
              </div>
              <p className="p-3 font-display text-xl">{open.cap}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
