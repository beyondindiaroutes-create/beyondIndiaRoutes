'use client';
import { useEffect, useRef, useState } from 'react';
import { animate } from 'framer-motion';
import { inr } from '@/lib/pricing';

export default function AnimatedNumber({ value }) {
  const [shown, setShown] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    const c = animate(prev.current, value, { duration: 0.8, ease: 'easeOut', onUpdate: (v) => setShown(v) });
    prev.current = value;
    return () => c.stop();
  }, [value]);
  return <span>{inr(shown)}</span>;
}
