'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const CARDS = '.card, .why-card, .ind-card, .svc-stage, .fact, .other-ind a, .contact-line, .form-card';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* Page-wide motion: scroll reveals, card spotlight and tilt, parallax, timeline progress, progress bar.
   Runs again after each page change. Motion is skipped when the visitor prefers reduced motion. */
export default function SiteEffects() {
  const pathname = usePathname();
  const progress = useRef(null);

  useEffect(() => {
    const ctrl = new AbortController();
    const on = (target, type, fn, opts) => target.addEventListener(type, fn, { ...opts, signal: ctrl.signal });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* reveal on scroll: blur to focus, siblings staggered */
    const timers = [];
    const groupIndex = new Map();
    const items = document.querySelectorAll('.reveal');
    items.forEach(el => {
      const i = groupIndex.get(el.parentElement) || 0;
      groupIndex.set(el.parentElement, i + 1);
      el.style.setProperty('--d', `${Math.min(i, 6) * 90}ms`);
    });
    const show = el => {
      el.classList.add('in');
      const delay = parseFloat(el.style.getPropertyValue('--d')) || 0;
      timers.push(setTimeout(() => el.classList.add('done'), reduce ? 0 : 950 + delay));
    };
    let io;
    if (reduce) items.forEach(show);
    else {
      io = new IntersectionObserver(entries => entries.forEach(en => {
        if (en.isIntersecting) { show(en.target); io.unobserve(en.target); }
      }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      items.forEach(el => io.observe(el));
    }

    /* cursor spotlight on cards, 3D tilt on industry cards */
    if (finePointer) {
      document.querySelectorAll(CARDS).forEach(el => el.classList.add('spot'));
      on(document, 'pointermove', e => {
        const el = e.target.closest?.('.spot');
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        if (!reduce && el.classList.contains('ind-card')) {
          el.style.setProperty('--ry', `${((x / r.width - 0.5) * 8).toFixed(2)}deg`);
          el.style.setProperty('--rx', `${((0.5 - y / r.height) * 8).toFixed(2)}deg`);
        }
      }, { passive: true });
      on(document, 'pointerout', e => {
        const el = e.target.closest?.('.ind-card');
        if (el && !el.contains(e.relatedTarget)) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); }
      });
    }

    /* scroll-driven effects, at most once per frame */
    const parallax = [...document.querySelectorAll('[data-parallax]')];
    const timelines = [...document.querySelectorAll('.timeline')];
    const onScroll = () => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      progress.current?.style.setProperty('--sp', max > 0 ? (window.scrollY / max).toFixed(4) : 0);
      if (!reduce) {
        parallax.forEach(el => {
          const r = el.parentElement.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const offset = (r.top + r.height / 2 - vh / 2) * -parseFloat(el.dataset.parallax);
          el.style.transform = `translate3d(0,${offset.toFixed(1)}px,0)`;
        });
      }
      timelines.forEach(tl => {
        const r = tl.getBoundingClientRect();
        const p = reduce ? 1 : clamp((vh * 0.8 - r.top) / (r.height + vh * 0.25), 0, 1);
        tl.style.setProperty('--p', p.toFixed(3));
        const steps = [...tl.children];
        steps.forEach((s, i) => s.classList.toggle('active', p >= i / Math.max(steps.length - 1, 1) - 0.02));
      });
    };
    let frame = 0;
    const schedule = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; onScroll(); }); };
    on(window, 'scroll', schedule, { passive: true });
    on(window, 'resize', schedule, { passive: true });
    onScroll();

    return () => { ctrl.abort(); io?.disconnect(); timers.forEach(clearTimeout); cancelAnimationFrame(frame); };
  }, [pathname]);

  /* analytics: clicks on [data-cta], picked up by GA4 or Tag Manager once installed */
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    const onClick = e => {
      const cta = e.target.closest('[data-cta]');
      if (cta) window.dataLayer.push({ event: 'cta_click', cta_label: cta.getAttribute('data-cta'), page_path: window.location.pathname });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return <div className="scroll-progress" ref={progress} aria-hidden="true" />;
}
