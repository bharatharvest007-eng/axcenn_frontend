import { Breadcrumbs, PageHero } from '@/components/sections';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Privacy Policy | AXCENN CONSULTING',
  description: 'How AXCENN CONSULTING collects and uses information submitted through the employer enquiry form on this website.',
  path: '/privacy'
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero>
        <Breadcrumbs current="Privacy Policy" />
        <h1>Privacy Policy</h1>
        <p className="lead">Last updated: December 2026</p>
      </PageHero>
      <section className="section">
        <div className="container prose">
          <p>This notice explains how AXCENN CONSULTING (&ldquo;AXCENN&rdquo;, &ldquo;we&rdquo;) handles information you provide through this website.</p>
          <h2>Who we are</h2>
          <p>AXCENN CONSULTING, Hyderabad, Telangana, India. You can contact us at <a href="mailto:admin@axcennconsulting.com">admin@axcennconsulting.com</a>.</p>
          <h2>Information we collect</h2>
          <p>When you submit the employer enquiry form, we collect the details you enter: your name, company name, business email, contact number (if provided), the job title you are hiring for, industry, hiring location, number of vacancies, expected hiring timeline and any additional requirements.</p>
          <p>Like most websites, our hosting provider may also record standard technical information such as your IP address, browser type and the pages you visit. If we enable website analytics, it may use cookies to measure how the site is used.</p>
          <h2>How we use it</h2>
          <p>We use enquiry details only with your consent, which you give by ticking the consent box on the form.</p>
          <ul>
            <li>To review and respond to your hiring enquiry</li>
            <li>To communicate with you about our recruitment services</li>
            <li>To keep a record of business enquiries</li>
          </ul>
          <h2>Sharing</h2>
          <p>Enquiries are stored securely in a cloud database (MongoDB Atlas), and a copy is sent to our business email inbox. Both can be accessed only by authorized AXCENN staff. We do not sell your information. We may share it with service providers that help us operate this website, such as our hosting and database providers, or where required by law.</p>
          <h2>Retention</h2>
          <p>We keep enquiry information for as long as needed to respond to you and maintain business records, and then delete it.</p>
          <h2>Your choices</h2>
          <p>You can ask us to access, correct or delete the information you have submitted by emailing <a href="mailto:admin@axcennconsulting.com">admin@axcennconsulting.com</a>.</p>
          <h2>Changes</h2>
          <p>We may update this notice from time to time. The date above shows when it was last revised.</p>
        </div>
      </section>
    </>
  );
}
