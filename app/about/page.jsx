import Image from 'next/image';
import Link from 'next/link';
import { Arrow, Breadcrumbs, CtaBand, JsonLd, PageHero } from '@/components/sections';
import { ORGANIZATION, breadcrumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'About AXCENN | India-Based Recruitment Partner for US Employers',
  description: 'AXCENN CONSULTING is an India-based recruitment company headquartered in Hyderabad, supporting US employers with permanent recruitment across Construction, Manufacturing, Engineering and Logistics.',
  path: '/about'
});

const HERO_IMAGE = { src: '/assets/vqyYesf0cwMmuAaJGOY7T7TqcFU.png', position: 'center 60%', heroAlt: '' };

export default function AboutPage() {
  return (
    <>
      <JsonLd graph={[breadcrumbs('About Us', '/about'), ORGANIZATION]} />

      <PageHero image={HERO_IMAGE}>
        <Breadcrumbs current="About Us" />
        <span className="eyebrow">About AXCENN</span>
        <h1>An India-based recruitment partner for US employers</h1>
        <p className="lead">AXCENN CONSULTING is headquartered in Hyderabad, India, and supports US employers with specialized permanent recruitment across Construction, Manufacturing, Engineering and Logistics.</p>
        <div className="btn-row">
          <Link href="/contact#enquiry" className="btn btn-noise btn-lg" data-cta="about-hero">Discuss a Hiring Requirement <span className="arr" aria-hidden="true">&rarr;</span></Link>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="whoTitle">
        <div className="container split">
          <div className="split-img framed reveal"><Image src="/assets/WX4z2BOkUAik5lloOZgC3VlbcOM.png" alt="Five professionals in business suits walking down a corridor" width={1252} height={768} sizes="(max-width: 980px) 100vw, 600px" /></div>
          <div className="reveal">
            <span className="eyebrow">Who We Are</span>
            <h2 id="whoTitle">A lean, specialist recruitment company</h2>
            <p>AXCENN CONSULTING is an India-based recruitment company headquartered in Hyderabad, supporting US employers with specialized permanent recruitment solutions.</p>
            <p>We work with US employers remotely, aligning our working hours and communication with your time zone. We operate as a lean, founder-led team, which means you deal directly with the people sourcing and screening your candidates.</p>
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="focusTitle">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Our Recruitment Focus</span>
            <h2 id="focusTitle">Permanent hiring in four industrial sectors</h2>
            <p>We deliberately keep our focus narrow. Our core service is permanent, direct-hire recruitment for US employers in Construction, Manufacturing, Engineering, and Logistics &amp; Skilled Trades. We do not currently offer contract staffing, temporary staffing, executive search, payroll or employer-of-record services.</p>
          </div>
          <div className="grid-3">
            <article className="card glass reveal"><span className="idx">01</span><h3>Permanent roles only</h3><p>Every search is for a full-time employee who joins your payroll, not a contractor placed through us.</p></article>
            <article className="card glass reveal"><span className="idx">02</span><h3>Defined industries</h3><p>Working in four sectors lets us learn the roles, certifications and working conditions behind each requirement.</p></article>
            <article className="card glass reveal"><span className="idx">03</span><h3>US employers</h3><p>We support companies hiring for positions based in the United States.</p></article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="approachTitle">
        <div className="container split reverse">
          <div className="reveal">
            <span className="eyebrow">Our Approach</span>
            <h2 id="approachTitle">Understand the requirement before presenting candidates</h2>
            <p>We combine hands-on candidate sourcing, structured screening and personalized recruitment coordination to help employers identify professionals suited to their hiring requirements.</p>
            <p>Our approach is built around transparent communication, attention to detail and a commitment to understanding every hiring requirement before presenting candidates.</p>
            <ul className="checks">
              <li>A detailed briefing on the role, qualifications, salary range and timeline</li>
              <li>Candidates screened against your job description and agreed criteria</li>
              <li>Profiles submitted only with the candidate&rsquo;s authorization</li>
              <li>Regular updates from sourcing through to interview and offer</li>
            </ul>
          </div>
          <div className="split-stack">
            <div className="split-img framed reveal"><Image src="/assets/ve39ctJ4uWpGz4Nu9bpgkTCxw.png" alt="Team in discussion around a meeting table" width={1252} height={1168} sizes="(max-width: 980px) 100vw, 600px" style={{ objectPosition: 'center 20%' }} /></div>
            <aside className="card glass reveal">
              <h3>How we engage</h3>
              <p style={{ marginBottom: 14 }}>We offer contingency-based permanent recruitment, subject to a recruitment agreement with mutually agreed commercial terms.</p>
              <p><Link href="/services" className="link-arrow">How our service works <Arrow /></Link></p>
            </aside>
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="indTitle">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Industries We Serve</span>
            <h2 id="indTitle">Where we recruit</h2>
          </div>
          <div className="grid-2">
            <Link href="/construction-recruitment" className="card glass reveal"><h3>Construction</h3><p style={{ marginBottom: 14 }}>Project management, estimating, engineering and site operations roles for construction companies.</p><span className="link-arrow">Explore Construction <Arrow /></span></Link>
            <Link href="/manufacturing-recruitment" className="card glass reveal"><h3>Manufacturing</h3><p style={{ marginBottom: 14 }}>CNC machining, production, quality control and plant operations roles for manufacturers.</p><span className="link-arrow">Explore Manufacturing <Arrow /></span></Link>
            <Link href="/engineering-recruitment" className="card glass reveal"><h3>Engineering</h3><p style={{ marginBottom: 14 }}>Mechanical, civil, structural, design and project engineering roles.</p><span className="link-arrow">Explore Engineering <Arrow /></span></Link>
            <Link href="/logistics-skilled-trades-recruitment" className="card glass reveal"><h3>Logistics &amp; Skilled Trades</h3><p style={{ marginBottom: 14 }}>Warehouse, distribution, dispatch, maintenance and skilled trades roles.</p><span className="link-arrow">Explore Logistics &amp; Skilled Trades <Arrow /></span></Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="founderTitle">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Founder Introduction</span>
            <h2 id="founderTitle">Founder-led recruitment</h2>
          </div>
          <article className="founder glass reveal">
            <div className="founder-mark" aria-hidden="true">A</div>
            <div>
              {/* Add the founder's name and title here, e.g. <h3>Full Name</h3><p className="role-line">Founder, AXCENN CONSULTING</p> */}
              <h3>Founder, AXCENN CONSULTING</h3>
              <p className="role-line">Hyderabad, India</p>
              <p>AXCENN&rsquo;s recruitment operations are founder-led, with hands-on experience in US candidate sourcing, resume screening and candidate submission.</p>
              <p>Because we are a lean team, the founder is directly involved in understanding each hiring requirement and in reviewing the candidates we present.</p>
            </div>
          </article>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
