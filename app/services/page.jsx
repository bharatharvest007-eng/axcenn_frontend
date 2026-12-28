import Link from 'next/link';
import { Breadcrumbs, CtaBand, JsonLd, NumberedCards, Orbs, PageHero, Process } from '@/components/sections';
import { FAQS, SEARCH_STAGES } from '@/lib/content';
import { breadcrumbs, pageMeta, service } from '@/lib/seo';

const FAQ_PAGE = { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };

export const metadata = pageMeta({
  title: 'Permanent Recruitment Services for US Employers | AXCENN',
  description: 'Permanent, direct-hire recruitment for US employers, with candidate sourcing, screening and qualification, and recruitment coordination for industrial roles.',
  path: '/services'
});

const HERO_IMAGE = { src: '/assets/s9zLAEedTJjK9vgTcmUQw8uZIKE.png', position: 'center 42%', heroAlt: '' };

export default function ServicesPage() {
  return (
    <>
      <JsonLd graph={[breadcrumbs('Services', '/services'), FAQ_PAGE, service('Permanent Recruitment')]} />

      <PageHero image={HERO_IMAGE}>
        <Breadcrumbs current="Services" />
        <span className="eyebrow">Recruitment Services</span>
        <h1>Permanent Recruitment for US Employers</h1>
        <p className="lead">AXCENN focuses on one thing: helping US employers make permanent, direct hires in construction, manufacturing, engineering, logistics and skilled trades.</p>
        <div className="btn-row">
          <Link href="/contact#enquiry" className="btn btn-noise btn-lg" data-cta="services-hero">Discuss a Hiring Requirement <span className="arr" aria-hidden="true">&rarr;</span></Link>
          <Link href="#capabilities" className="btn btn-ghost btn-lg">Our Capabilities</Link>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="permTitle">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Primary Service</span>
            <h2 id="permTitle">What permanent recruitment with AXCENN includes</h2>
            <p>We recruit full-time employees who join your payroll and stay with your organization for the long term. Every search follows the same structured process.</p>
            <ul className="checks">
              <li>A briefing to define the role, qualifications, salary range and hiring timeline</li>
              <li>Targeted sourcing of candidates who match your industry and role</li>
              <li>Screening and qualification before any profile is submitted</li>
              <li>A shortlist with a concise summary for each candidate</li>
              <li>Interview coordination, offer support and joining follow-up</li>
            </ul>
          </div>
          <aside className="card glass reveal">
            <h3>Who we work with</h3>
            <p style={{ marginBottom: 18 }}>US employers hiring permanent staff, including:</p>
            <ul className="checks sm">
              <li>General and specialty contractors</li>
              <li>Manufacturers and industrial plants</li>
              <li>Engineering and design firms</li>
              <li>Warehousing, distribution and transportation companies</li>
              <li>Employers hiring skilled trades</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section alt has-orbs" id="capabilities" aria-labelledby="capsTitle">
        <Orbs />
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">How It Works</span>
            <h2 id="capsTitle">What every permanent search includes</h2>
            <p>From the first briefing to the candidate&rsquo;s first weeks in your team, these are the stages we manage for you.</p>
          </div>
          <div className="grid-4"><NumberedCards items={SEARCH_STAGES} /></div>
        </div>
      </section>

      <section className="section" aria-labelledby="modelTitle">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Commercial Model</span>
            <h2 id="modelTitle">Contingency-based permanent recruitment</h2>
            <p>AXCENN can offer contingency recruitment, subject to a recruitment contract agreed with you before the search begins. The contract sets out the fee, payment terms and any replacement terms.</p>
            <p>Commercial terms are agreed individually for each client and each requirement. Share your requirement and we will discuss terms with you directly.</p>
          </div>
          <aside className="card glass reveal">
            <h3>What we do not provide</h3>
            <p style={{ marginBottom: 16 }}>To be clear about our scope, AXCENN does not currently provide:</p>
            <ul className="checks sm">
              <li>US payroll or employer-of-record (EOR) services</li>
              <li>Contract or temporary staffing</li>
              <li>Contract workforce management</li>
              <li>Executive search or full recruitment process outsourcing (RPO)</li>
            </ul>
            <p style={{ marginTop: 16 }}>Candidates we recruit are employed directly by your organization.</p>
          </aside>
        </div>
      </section>

      <Process />

      <section className="section alt" aria-labelledby="faqTitle">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">FAQ</span>
            <h2 id="faqTitle">Common questions from employers</h2>
          </div>
          <div className="faq">
            {FAQS.map(f => <details className="reveal" key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
