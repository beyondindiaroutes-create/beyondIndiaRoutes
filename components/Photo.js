'use client';
import { useEffect, useRef, useState } from 'react';
import { CLOUDINARY } from '@/lib/data';
import { optimize } from '@/lib/images';

// Image slot. Order: Cloudinary (bihar-tour/images/<slot>) -> /public/images/<slot>.jpg -> built-in /public/images/<slot>.svg.
// Drop your own photo in /public/images with the slot name (e.g. hero-rajgir.jpg) and it replaces the placeholder.
export default function Photo({ slot, alt = '', className = '', grad = 'from-forest/70 to-midnight', w = 900, priority = false, fit = 'object-cover' }) {
  const cloud = CLOUDINARY.cloudName
    ? optimize(`https://res.cloudinary.com/${CLOUDINARY.cloudName}/image/upload/bihar-tour/images/${slot}`, w)
    : null;
  const list = [cloud, `/images/${slot}.jpg`, `/images/${slot}.svg`].filter(Boolean);
  const [i, setI] = useState(0);
  const ref = useRef(null);

  useEffect(() => setI(0), [slot]);
  // server-rendered <img> can fail before React attaches onError -> re-check after mount
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setI((x) => x + 1);
  }, [i, slot]);

  const pos = /\b(absolute|fixed|relative)\b/.test(className) ? '' : 'relative';
  return (
    <span className={`${pos} block overflow-hidden bg-gradient-to-br ${grad} ${className}`}>
      {i < list.length && (
        <img
          ref={ref}
          key={list[i]}
          src={list[i]}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`absolute inset-0 h-full w-full text-transparent ${fit}`}
          onError={() => setI((x) => x + 1)}
        />
      )}
    </span>
  );
}
