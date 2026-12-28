'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SERVICES } from '@/lib/content';
import Icon from './Icon';

/** Service tabs: hover, click or arrow keys switch the panel. */
export default function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);

  const onKeyDown = (e, i) => {
    const target = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: SERVICES.length - 1 }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    const next = (target + SERVICES.length) % SERVICES.length;
    setActive(next);
    tabs.current[next].focus();
  };

  return (
    <div className="svc-explorer reveal">
      <div className="svc-tabs" role="tablist" aria-label="Recruitment services" aria-orientation="vertical">
        {SERVICES.map((s, i) => (
          <button key={s.title} type="button" role="tab" id={`svcTab${i + 1}`} aria-controls={`svcPane${i + 1}`}
            className={i === active ? 'svc-tab is-active' : 'svc-tab'} aria-selected={i === active} tabIndex={i === active ? 0 : -1}
            ref={el => { tabs.current[i] = el; }}
            onClick={() => setActive(i)} onKeyDown={e => onKeyDown(e, i)}
            onPointerEnter={e => { if (e.pointerType === 'mouse') setActive(i); }}>
            <span className="svc-tab-num">0{i + 1}</span>
            <span className="svc-tab-title">{s.title}<small>{s.note}</small></span>
            <span className="svc-tab-arr" aria-hidden="true">&rarr;</span>
          </button>
        ))}
      </div>
      <div className="svc-stage glass">
        {SERVICES.map((s, i) => (
          <div key={s.title} className="svc-pane" role="tabpanel" id={`svcPane${i + 1}`} aria-labelledby={`svcTab${i + 1}`} tabIndex={0} hidden={i !== active}>
            <div className="svc-pane-img"><Image src={s.image.src} alt="" fill sizes="(max-width: 980px) 100vw, 620px" style={{ objectPosition: s.image.position }} /></div>
            <div className="svc-icon" aria-hidden="true"><Icon name={s.icon} /></div>
            <span className="badge">{s.badge}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul className="checks sm">{s.points.map(p => <li key={p}>{p}</li>)}</ul>
            <div className="btn-row">
              <Link href="#enquiry" className="btn btn-noise" data-cta={s.cta}>Discuss a Hiring Requirement</Link>
              <Link href="/services" className="btn btn-ghost">Service Details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
