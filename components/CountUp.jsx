'use client';

import { useEffect, useRef, useState } from 'react';

/** Counts from 0 to `end` when it scrolls into view. The final number is in the page's HTML from the start. */
export default function CountUp({ end, suffix = '' }) {
  const ref = useRef(null);
  const [value, setValue] = useState(end);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    setValue(0);
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = t => {
        const k = Math.min(Math.max(t - t0, 0) / 1600, 1);
        setValue(Math.round(end * (1 - Math.pow(1 - k, 3))));
        if (k < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [end]);

  return <span ref={ref}>{value}{suffix}</span>;
}
