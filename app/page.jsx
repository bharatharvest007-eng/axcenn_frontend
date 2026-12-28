import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import CountUp from '@/components/CountUp';
import ServiceExplorer from '@/components/ServiceExplorer';
import Spotlight from '@/components/Spotlight';
import { Arrow, CtaBand, EnquirySection, JsonLd, Orbs, Process, SplitHeadline } from '@/components/sections';
import { CORE_VALUES, MARQUEE_ROWS, PURPOSE, WHY_AXCENN } from '@/lib/content';
import { INDUSTRIES, INDUSTRY_WALL } from '@/lib/industries';
import { ORGANIZATION, SITE_URL, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'US Recruitment Agency | Construction & Manufacturing Hiring | AXCENN',
  description: 'AXCENN CONSULTING supports US employers with permanent recruitment across Construction, Manufacturing, Engineering, Logistics and Skilled Trades.',
  path: '/'
});

const WEBSITE = { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'AXCENN CONSULTING', publisher: { '@id': `${SITE_URL}/#org` } };

function MarqueeList({ roles, copy }) {
  return <ul className="marquee-list" aria-hidden={copy || undefined}>{roles.map(([role, sector]) => <li className="marquee-item" key={role}>{role} <small>{sector}</small></li>)}</ul>;
}

function WallTile({ tile: { name, wide, small, height } }) {
  const common = { alt: '', width: 1252, height };
  const { props: { srcSet } } = getImageProps({ ...common, src: wide, sizes: '360px' });   // taller than it is wide, so it is cropped at the sides
  const { props: img } = getImageProps({ ...common, src: small, sizes: '50vw' });
  return (
    <li className="wall-tile" style={{ aspectRatio: `1252 / ${height}` }}>
      <picture><source media="(min-width: 1141px)" srcSet={srcSet} sizes="360px" /><img {...img} /></picture>
      <span>{name}</span>
    </li>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd graph={[ORGANIZATION, WEBSITE]} />

      <section className="hero has-orbs">
        <Image className="hero-map" src="/assets/mu0uFXyb1QagN99YHIAi9LFA7pY.png" alt="" width={3936} height={2112} sizes="(max-width: 1000px) 150vw, 1500px" loading="eager" fetchPriority="high" />
        <div className="hero-fade" />
        <div className="hero-grid" aria-hidden="true" />
        <Orbs />
        <div className="container hero-content">
          <Spotlight className="wordmark" loop aria-hidden="true"><span className="wordmark-base">AXCENN</span><span className="wordmark-lit">AXCENN</span></Spotlight>
          <SplitHeadline parts={['Specialized Recruitment for ', { shine: 'America’s Industrial Workforce.' }]} />
          <p className="lead">AXCENN CONSULTING helps US construction, manufacturing, engineering and logistics companies identify, screen and hire qualified professionals through focused recruitment solutions.</p>
          <p className="lead hero-sub">Operating from Hyderabad, India, we support US employers with dedicated sourcing, candidate screening and recruitment delivery.</p>
          <div className="btn-row">
            <Link href="#enquiry" className="btn btn-noise btn-lg" data-cta="hero-primary">Discuss a Hiring Requirement <span className="arr" aria-hidden="true">&rarr;</span></Link>
            <Link href="#industries-d" className="btn btn-ghost btn-lg" data-cta="hero-secondary">Explore Our Expertise</Link>
          </div>
          <ul className="hero-tags" aria-label="Industries">{INDUSTRIES.map(i => <li key={i.slug}>{i.name}</li>)}</ul>
          <p className="hero-tagline">Empowering Intelligence, Elevating Talent</p>
        </div>
      </section>

      <section className="marquee-band" aria-label="Example positions we recruit for">
        {MARQUEE_ROWS.map((roles, i) => (
          <div className={i % 2 ? 'marquee reverse' : 'marquee'} key={i}><div className="marquee-track"><MarqueeList roles={roles} /><MarqueeList roles={roles} copy /></div></div>
        ))}
      </section>

      <section className="section" aria-label="Mission, vision and core values">
        <div className="container purpose">
          {PURPOSE.map(p => (
            <article className="photo-card purpose-card reveal" key={p.title}>
              <Image src={p.image} alt="" fill sizes="(max-width: 980px) 100vw, 600px" />
              <h2>{p.title}</h2>
              <p>{p.text}</p>
            </article>
          ))}
          <h2 className="values-title reveal">Core Values</h2>
          <ul className="values">
            {CORE_VALUES.map(v => <li className="photo-card reveal" key={v.name}><Image src={v.image} alt="" fill sizes="(max-width: 980px) 50vw, 300px" /><span>{v.name}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="section wall-section" id="industries-d" aria-labelledby="wallTitle">
        <div className="container">
          <div className="section-head center reveal">
            <h2 id="wallTitle">Industries We Serve</h2>
            <p className="tagline">We adapt our recruitment strategy to the dynamics of every industry.</p>
          </div>
          <div className="wall">{INDUSTRY_WALL.map(col => <ul className="reveal" key={col[0].name}>{col.map(t => <WallTile tile={t} key={t.name} />)}</ul>)}</div>
        </div>
      </section>

      <section className="section alt has-orbs" id="services-d" aria-labelledby="svcTitle">
        <Orbs />
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Our Recruitment Services</span>
            <h2 id="svcTitle">Permanent recruitment, done with focus</h2>
            <p>Our recruitment services are built around one engagement model: permanent, direct-hire recruitment for US employers. Select a service to see what it includes.</p>
          </div>
          <ServiceExplorer />
        </div>
      </section>

      <section className="stats-band" aria-label="AXCENN at a glance">
        <div className="container">
          <dl className="stats">
            <div className="stat reveal"><dt>Specialist industries</dt><dd><CountUp end={4} /></dd></div>
            <div className="stat reveal"><dt>Step recruitment process</dt><dd><CountUp end={5} /></dd></div>
            <div className="stat reveal"><dt>Role types we recruit for</dt><dd><CountUp end={20} suffix="+" /></dd></div>
            <div className="stat reveal"><dt>Permanent, direct-hire focus</dt><dd><CountUp end={100} suffix="%" /></dd></div>
          </dl>
        </div>
      </section>

      <section className="section why" aria-labelledby="whyTitle">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">Why Choose AXCENN</span>
            <h2 id="whyTitle">A focused partner for your permanent hiring</h2>
            <p>What working with AXCENN looks like in practice.</p>
          </div>
          <div className="why-grid">
            {WHY_AXCENN.map((w, i) => <article className="why-card reveal" key={w.title}><span className="why-num">0{i + 1}</span><h3>{w.title}</h3><p>{w.text}</p></article>)}
          </div>
        </div>
      </section>

      <Process alt orbs />

      <section className="section" id="about-d" aria-labelledby="aboutTitle">
        <div className="container split">
          <div className="split-img reveal"><Image src="/assets/afSSFoun60aGasEca4BUK3iHqg.png" alt="Professionals reviewing a world map on a digital display" width={3544} height={1944} sizes="(max-width: 980px) 100vw, 600px" /></div>
          <div className="reveal">
            <span className="eyebrow">About AXCENN</span>
            <h2 id="aboutTitle">A focused recruitment partner for US employers</h2>
            <p>AXCENN CONSULTING is an India-based recruitment company headquartered in Hyderabad, supporting US employers with specialized permanent recruitment solutions. Our recruitment focus includes Construction, Manufacturing, Engineering and Logistics.</p>
            <p>We combine hands-on candidate sourcing, structured screening and personalized recruitment coordination to help employers identify professionals suited to their hiring requirements. Our approach is built around transparent communication, attention to detail and a commitment to understanding every hiring requirement before presenting candidates.</p>
            <div className="founder-note glass">
              <span className="badge">Founder-led</span>
              <p>Founder-led recruitment operations with hands-on experience in US candidate sourcing, resume screening and candidate submission.</p>
            </div>
            <dl className="facts">
              <div className="fact glass"><dt>Headquarters</dt><dd>Hyderabad, India</dd></div>
              <div className="fact glass"><dt>We support</dt><dd>US employers</dd></div>
              <div className="fact glass"><dt>Primary service</dt><dd>Permanent recruitment</dd></div>
              <div className="fact glass"><dt>Industries</dt><dd>4 specialist sectors</dd></div>
            </dl>
            <Link href="/about" className="link-arrow">More about AXCENN <Arrow /></Link>
          </div>
        </div>
      </section>

      <CtaBand href="#enquiry" />

      <EnquirySection
        title="Tell us about your hiring requirement"
        text="Complete the form and the AXCENN team will review your requirement and get in touch to discuss next steps."
      />
    </>
  );
}
