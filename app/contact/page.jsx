import { Breadcrumbs, ContactLine, EmailLine, EnquiryPanel, HeadquartersLine, JsonLd, PageHero } from '@/components/sections';
import { ORGANIZATION, SITE_URL, breadcrumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Contact AXCENN CONSULTING | Employer Hiring Enquiries',
  description: 'Contact AXCENN CONSULTING to discuss a permanent hiring requirement in construction, manufacturing, engineering, logistics or skilled trades.',
  path: '/contact'
});

const CONTACT_PAGE = { '@type': 'ContactPage', name: 'Contact AXCENN CONSULTING', url: `${SITE_URL}/contact`, about: { '@id': `${SITE_URL}/#org` } };

const HERO_IMAGE = { src: '/assets/yBqEbmNhidSYUjr60ZO4RSDLUA.png', position: 'center 70%', heroAlt: '' };

export default function ContactPage() {
  return (
    <>
      <JsonLd graph={[breadcrumbs('Contact', '/contact'), CONTACT_PAGE, ORGANIZATION]} />

      <PageHero image={HERO_IMAGE}>
        <Breadcrumbs current="Contact" />
        <span className="eyebrow">Contact</span>
        <h1>Contact AXCENN CONSULTING</h1>
        <p className="lead">Discuss a permanent hiring requirement for your US team. Send your details through the employer enquiry form, or email us directly.</p>
      </PageHero>

      <section className="section" id="enquiry" aria-labelledby="contactTitle">
        <div className="container enquiry-layout">
          <div className="enquiry-aside reveal">
            <h2 id="contactTitle" style={{ fontSize: 'clamp(28px,3vw,36px)' }}>Company details</h2>
            <p>We work with US employers remotely from our office in Hyderabad, India.</p>
            <ul className="contact-lines">
              <ContactLine icon="building" label="Company"><span>AXCENN CONSULTING</span></ContactLine>
              <HeadquartersLine />
              <EmailLine />
              <ContactLine icon="globe" label="Website"><a href="https://www.axcennconsulting.com/">www.axcennconsulting.com</a></ContactLine>
            </ul>
          </div>
          <EnquiryPanel />
        </div>
      </section>
    </>
  );
}
