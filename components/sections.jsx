// Server components shared by several pages.
import Image from 'next/image';
import Link from 'next/link';
import { CONTACT_EMAIL, PROCESS_STEPS } from '@/lib/content';
import EnquiryForm from './EnquiryForm';
import Icon from './Icon';
import Spotlight from './Spotlight';

export const Arrow = () => <span aria-hidden="true">&rarr;</span>;

/** Structured data for search engines. */
export function JsonLd({ graph }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Ambient glow behind a section. The section needs the has-orbs class. */
export function Orbs() {
  return (
    <>
      <span className="glow-orb orb-a" aria-hidden="true" data-parallax="0.18" />
      <span className="glow-orb orb-b" aria-hidden="true" data-parallax="-0.12" />
    </>
  );
}

/** Headline split into words that blur in one after another. Pass plain strings or { shine: 'text' }. */
export function SplitHeadline({ parts }) {
  let i = 0;
  const words = text => text.split(/(\s+)/).filter(Boolean).map(w => (/^\s+$/.test(w) ? w : <span className="w" key={i} style={{ '--i': i++ }}>{w}</span>));
  return <h1 className="wsplit">{parts.map(p => (typeof p === 'string' ? words(p) : <span className="shine" key="shine">{words(p.shine)}</span>))}</h1>;
}

export function Breadcrumbs({ trail = [], current }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="crumbs">
        <li><Link href="/">Home</Link></li>
        {trail.map(t => <li key={t.href}><Link href={t.href}>{t.name}</Link></li>)}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

/** Photos are resized by Next.js; illustrations (.svg) are served as they are. */
const HeroPicture = ({ alt, ...props }) => (props.src.endsWith('.svg') ? <img alt={alt} {...props} /> : <Image alt={alt} {...props} fill sizes="100vw" loading="eager" />);

/** Heading area of the inner pages. `image` adds a background picture. */
export function PageHero({ image, children, ...props }) {
  return (
    <section className={`page-hero has-orbs${image ? '' : ' plain'}`} {...props}>
      {image && <div className="page-hero-bg"><HeroPicture src={image.src} alt={image.heroAlt} style={{ objectPosition: image.position }} fetchPriority="high" /></div>}
      <Orbs />
      <div className="container reveal">{children}</div>
    </section>
  );
}

export function NumberedCards({ items }) {
  return items.map((c, i) => (
    <article className="card glass reveal" key={c.title}><span className="idx">0{i + 1}</span><h3>{c.title}</h3><p>{c.text}</p></article>
  ));
}

export function Process({ alt = false, orbs = false }) {
  return (
    <section className={`section${alt ? ' alt' : ''}${orbs ? ' has-orbs' : ''}`} id="process" aria-labelledby="processTitle">
      {orbs && <Orbs />}
      <div className="container">
        <div className="section-head center reveal">
          <span className="eyebrow">Our Recruitment Process</span>
          <h2 id="processTitle">Five clear steps from brief to hire</h2>
          <p>A structured process keeps your hiring moving and makes sure every candidate you meet has been qualified against your requirements.</p>
        </div>
        <ol className="timeline">
          {PROCESS_STEPS.map((s, i) => (
            <li className="step reveal" key={s.title}>
              <span className="step-dot" aria-hidden="true"><Icon name={s.icon} /></span>
              <span className="step-num">Step 0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CtaBand({ href = '/contact#enquiry' }) {
  return (
    <section className="section" aria-label="Hiring enquiry">
      <div className="container">
        <Spotlight className="cta-band glass reveal">
          <div className="cta-watermark" aria-hidden="true">AXCENN</div>
          <div className="cta-watermark lit" aria-hidden="true">AXCENN</div>
          <h2>Have an Open Position? Let&rsquo;s Find the Right Talent.</h2>
          <p>Tell us about your hiring requirements. Our recruitment team will review your needs and get in touch to discuss how AXCENN can support your hiring process.</p>
          <div className="btn-row">
            <Link href={href} className="btn btn-noise btn-lg" data-cta="cta-band">Submit Your Hiring Requirement <span className="arr" aria-hidden="true">&rarr;</span></Link>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-ghost btn-lg" data-cta="cta-email">Email {CONTACT_EMAIL}</a>
          </div>
        </Spotlight>
      </div>
    </section>
  );
}

export function ContactLine({ icon, label, children }) {
  return <li className="contact-line glass"><Icon name={icon} /><div><small>{label}</small>{children}</div></li>;
}
export const EmailLine = () => <ContactLine icon="mail" label="Email"><a href={`mailto:${CONTACT_EMAIL}`} data-cta="email">{CONTACT_EMAIL}</a></ContactLine>;
export const HeadquartersLine = () => <ContactLine icon="pin" label="Headquarters"><span>Hyderabad, Telangana, India</span></ContactLine>;

/** The form, with an email fallback for visitors without JavaScript. */
export function EnquiryPanel({ industry }) {
  return (
    <div className="reveal">
      <EnquiryForm industry={industry} />
      <noscript>
        <p className="form-sub">Please enable JavaScript to use the enquiry form, or email your requirement to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      </noscript>
    </div>
  );
}

export function EnquirySection({ title, text, industry }) {
  return (
    <section className="section" id="enquiry" aria-labelledby="enquiryTitle">
      <div className="container enquiry-layout">
        <div className="enquiry-aside reveal">
          <span className="eyebrow">Employer Enquiry</span>
          <h2 id="enquiryTitle">{title}</h2>
          <p>{text}</p>
          <ul className="checks sm">
            <li>Permanent, direct-hire positions</li>
            <li>Construction, manufacturing, engineering, logistics and skilled trades</li>
            <li>Employers hiring in the United States</li>
          </ul>
          <ul className="contact-lines"><EmailLine /><HeadquartersLine /></ul>
        </div>
        <EnquiryPanel industry={industry} />
      </div>
    </section>
  );
}
