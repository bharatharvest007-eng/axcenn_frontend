'use client';

import { useEffect, useRef } from 'react';

/* Holds an outlined "AXCENN" and a lit copy masked to a circle at --mx/--my (see globals.css).
   The light sweeps across once when it comes into view, then follows the cursor over the surrounding
   section. With `loop` it sweeps again every few seconds while idle. */
export default function Spotlight({ loop = false, children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const host = ref.current;
    const inHero = host.closest('.hero');
    const area = host.closest('.hero, .cta-band') || host;
    const set = (x, y) => { host.style.setProperty('--mx', `${x}px`); host.style.setProperty('--my', `${y}px`); };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { set(host.offsetWidth / 2, host.offsetHeight / 2); return; }

    let lastMove = 0, frame = 0, start = 0, interval = 0, visible = false, swept = false;
    const onMove = e => {
      lastMove = performance.now();
      const r = host.getBoundingClientRect();
      set(e.clientX - r.left, e.clientY - r.top);
    };
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (finePointer) area.addEventListener('pointermove', onMove);

    const sweep = () => {
      if (frame) return;
      const w = host.offsetWidth, h = host.offsetHeight, R = 320, t0 = performance.now();
      const step = t => {
        if (lastMove > t0) { frame = 0; return; }            // the visitor took over with the cursor
        const k = Math.min((t - t0) / 2600, 1);
        const ease = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        set(-R + (w + 2 * R) * ease, h / 2);
        frame = k < 1 ? requestAnimationFrame(step) : 0;
      };
      frame = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !swept) { swept = true; start = setTimeout(sweep, inHero ? 900 : 0); }
    }, { threshold: 0.4 });
    io.observe(host);
    if (loop) interval = setInterval(() => { if (visible && !document.hidden && performance.now() - lastMove > 4000) sweep(); }, 7000);

    return () => { area.removeEventListener('pointermove', onMove); io.disconnect(); clearTimeout(start); clearInterval(interval); cancelAnimationFrame(frame); };
  }, [loop]);

  return <div ref={ref} {...props}>{children}</div>;
}
