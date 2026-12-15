'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { INDUSTRIES } from '@/lib/industries';

const HAS_FORM = ['/', '/contact', ...INDUSTRIES.map(i => `/${i.slug}`)];   // pages with their own enquiry form

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [ddDismissed, setDdDismissed] = useState(false);   // hides the hover menu after a link is chosen
  const dd = useRef(null);
  const ddButton = useRef(null);

  const enquiry = HAS_FORM.includes(pathname) ? '#enquiry' : '/contact#enquiry';
  const current = path => (pathname === path ? 'page' : undefined);
  const closeMenu = () => setMenuOpen(false);
  const chooseIndustry = () => { setMenuOpen(false); setDdOpen(false); setDdDismissed(true); };

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onResize = () => { if (window.innerWidth > 1080) setMenuOpen(false); };
    const onClick = e => { if (dd.current && !dd.current.contains(e.target)) setDdOpen(false); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('click', onClick);
    };
  }, []);

  const onDdKeyDown = e => {
    if (e.key === 'Escape') { setDdOpen(false); ddButton.current.focus(); }
  };
  const ddClass = ['dd', pathname.endsWith('-recruitment') && 'current', ddOpen && 'open', ddDismissed && 'dismissed'].filter(Boolean).join(' ');

  return (
    <header className={scrolled ? 'nav scrolled' : 'nav'}>
      <div className="nav-inner">
        <nav className="nav-links" id="navLinks" aria-label="Main">
          <Link href="/" aria-current={current('/')} onClick={closeMenu}>Home</Link>
          <Link href="/about" aria-current={current('/about')} onClick={closeMenu}>About Us</Link>
          <div className={ddClass} ref={dd} onKeyDown={onDdKeyDown} onMouseLeave={() => setDdDismissed(false)}>
            <button type="button" ref={ddButton} aria-expanded={ddOpen} aria-controls="ddIndustries"
              onFocus={() => setDdDismissed(false)} onClick={() => { setDdDismissed(false); setDdOpen(o => !o); }}>Industries</button>
            <div className="dd-menu" id="ddIndustries">
              <Link href="/#industries-d" onClick={chooseIndustry}>All Industries<small>Our four specialist sectors</small></Link>
              {INDUSTRIES.map(i => (
                <Link key={i.slug} href={`/${i.slug}`} aria-current={current(`/${i.slug}`)} onClick={chooseIndustry}>{i.name}<small>{i.navRoles}</small></Link>
              ))}
            </div>
          </div>
          <Link href="/services" aria-current={current('/services')} onClick={closeMenu}>Our Services</Link>
          <Link href="/#process" onClick={closeMenu}>Our Recruitment Process</Link>
          <Link href="/contact" aria-current={current('/contact')} onClick={closeMenu}>Contact Us</Link>
          <Link href={enquiry} className="btn btn-noise mobile-only" data-cta="nav-mobile" onClick={closeMenu}>Discuss a Hiring Requirement</Link>
        </nav>
        <Link href={enquiry} className="btn btn-noise nav-cta desktop-only" data-cta="nav">Discuss a Hiring Requirement</Link>
        <button type="button" className="burger" aria-label="Menu" aria-expanded={menuOpen} aria-controls="navLinks" onClick={() => setMenuOpen(o => !o)}><span /><span /></button>
      </div>
    </header>
  );
}
