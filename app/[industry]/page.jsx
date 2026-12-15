// /construction-recruitment, /manufacturing-recruitment, /engineering-recruitment, /logistics-skilled-trades-recruitment
import Link from 'next/link';
import { Arrow, Breadcrumbs, EnquirySection, JsonLd, NumberedCards, PageHero, Process } from '@/components/sections';
import { INDUSTRIES, getIndustry } from '@/lib/industries';
import { breadcrumbs, pageMeta, service } from '@/lib/seo';

export const dynamicParams = false;   // any other address is a 404
export const generateStaticParams = () => INDUSTRIES.map(i => ({ industry: i.slug }));

export async function generateMetadata({ params }) {
  const { slug, meta } = getIndustry((await params).industry);
  return pageMeta({ ...meta, path: `/${slug}` });
}

export default async function IndustryPage({ params }) {
  const industry = getIndustry((await params).industry);
  const { slug, name, noun, image, meta } = industry;
  return (
    <>
      <JsonLd graph={[breadcrumbs(`${name} Recruitment`, `/${slug}`), service(`${name} Recruitment`, meta.description)]} />

      <PageHero image={image}>
        <Breadcrumbs trail={[{ name: 'Industries', href: '/#industries-d' }]} current={name} />
        <span className="eyebrow">Industry Focus</span>
        <h1>{industry.heading}</h1>
        <p className="lead">{industry.lead}</p>
        <div className="btn-row">
          <Link href="#enquiry" className="btn btn-noise btn-lg" data-cta="industry-hero">Discuss a Hiring Requirement <span className="arr" aria-hidden="true">&rarr;</span></Link>
          <Link href="#roles" className="btn btn-ghost btn-lg">Roles We Recruit For</Link>
        </div>
      </PageHero>

      <section className="section" id="roles" aria-labelledby="rolesTitle">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Positions</span>
            <h2 id="rolesTitle">{name} roles we recruit for</h2>
            <p>Typical permanent positions we support. If your role is not listed, tell us what you need.</p>
          </div>
          <ul className="roles reveal">{industry.roles.map(r => <li className="role" key={r}>{r}</li>)}</ul>
        </div>
      </section>

      <section className="section alt" aria-labelledby="focusTitle">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">What We Focus On</span>
            <h2 id="focusTitle">What matters in {noun} hiring</h2>
          </div>
          <div className="grid-3"><NumberedCards items={industry.focus} /></div>
        </div>
      </section>

      <section className="section" aria-labelledby="capTitle">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Recruitment Capabilities</span>
            <h2 id="capTitle">How we support your {noun} hiring</h2>
            <p>Each requirement follows the same structured approach, adapted to the realities of the role.</p>
            <ul className="checks">{industry.capabilities.map(c => <li key={c}>{c}</li>)}</ul>
          </div>
          <aside className="card glass reveal">
            <span className="badge">Permanent Recruitment</span>
            <h3>Focused on direct hires</h3>
            <p>AXCENN recruits permanent, full-time employees for your organization. We do not currently provide contract or temporary staffing.</p>
            <p style={{ marginTop: 18 }}><Link href="/services" className="link-arrow">How our service works <Arrow /></Link></p>
          </aside>
        </div>
      </section>

      <Process alt />

      <EnquirySection
        industry={name}
        title={`Discuss your ${noun} hiring requirement`}
        text="Tell us about the role, location and timeline. The industry is pre-selected for you; the AXCENN team will review your requirement and respond with next steps."
      />

      <section className="section alt" aria-labelledby="otherTitle">
        <div className="container">
          <div className="section-head reveal"><h2 id="otherTitle" style={{ fontSize: 'clamp(26px,3vw,34px)' }}>Other industries we specialize in</h2></div>
          <div className="other-ind reveal">
            {INDUSTRIES.filter(i => i.slug !== slug).map(i => <Link href={`/${i.slug}`} className="glass" key={i.slug}>{i.name} <Arrow /></Link>)}
          </div>
        </div>
      </section>
    </>
  );
}
