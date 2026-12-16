'use client';
import { useEffect, useState } from 'react';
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
  const [openIndex, setOpenIndex] = useState(null);
  const items = all.filter((g) => cat === 'All' || g.cat === cat).slice(0, limit || 99);
  const open = openIndex === null ? null : items[openIndex];
  const hues = ['from-amber-500/50 to-orange-900/60', 'from-emerald-500/50 to-teal-900/60', 'from-rose-500/40 to-purple-900/60', 'from-sky-500/40 to-indigo-900/60'];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenIndex(null);
      if (event.key === 'ArrowRight') setOpenIndex((index) => (index + 1) % items.length);
      if (event.key === 'ArrowLeft') setOpenIndex((index) => (index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, items.length]);
  return (
    <div>
      {!limit && (
        <div className="mb-8 flex flex-wrap gap-2">
          {cats.map((c) => <button key={c} onClick={() => { setCat(c); setOpenIndex(null); }} className={`rounded-full px-5 py-2 text-sm ${c === cat ? 'bg-gold text-midnight' : 'glass'}`}>{c}</button>)}
        </div>
      )}
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {items.map((g, i) => (
          <motion.button layout key={g.url || g.file} onClick={() => setOpenIndex(i)} whileHover={{ scale: 1.02 }}
            aria-label={`View ${g.cap}`}
            className={`glass relative block w-full overflow-hidden rounded-2xl bg-gradient-to-br ${hues[i % 4]} ${i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'}`}>
            <img src={g.url || `/gallery/${g.file}`} alt={g.cap} loading="lazy" className="absolute inset-0 h-full w-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-sm">{g.cap}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpenIndex(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
            role="dialog" aria-modal="true" aria-label="Photo viewer">
            <button onClick={() => setOpenIndex(null)} aria-label="Close photo viewer" className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl text-white transition hover:bg-white/20">×</button>
            <button onClick={(event) => { event.stopPropagation(); setOpenIndex((openIndex - 1 + items.length) % items.length); }} aria-label="Previous photo" className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-3xl text-white transition hover:bg-black/70 sm:left-8 sm:h-14 sm:w-14">‹</button>
            <div className="w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
              <div className="flex h-[65vh] items-center justify-center sm:h-[75vh]">
                <img src={open.url || `/gallery/${open.file}`} alt={open.cap} className="max-h-full max-w-full rounded-xl object-contain shadow-2xl" onError={(e) => (e.currentTarget.style.display = 'none')} />
              </div>
              <div className="mt-4 flex items-center justify-center gap-4 text-center text-white">
                <p className="font-display text-xl">{open.cap}</p>
                <span className="text-sm text-white/60">{openIndex + 1} / {items.length}</span>
              </div>
            </div>
            <button onClick={(event) => { event.stopPropagation(); setOpenIndex((openIndex + 1) % items.length); }} aria-label="Next photo" className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-3xl text-white transition hover:bg-black/70 sm:right-8 sm:h-14 sm:w-14">›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
