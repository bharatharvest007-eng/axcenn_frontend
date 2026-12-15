import Link from 'next/link';
import { Breadcrumbs, PageHero } from '@/components/sections';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Terms & Conditions | AXCENN CONSULTING',
  description: 'Terms and conditions for using the AXCENN CONSULTING website and submitting employer hiring enquiries.',
  path: '/terms'
});

export default function TermsPage() {
  return (
    <>
      <PageHero>
        <Breadcrumbs current="Terms &amp; Conditions" />
        <h1>Terms &amp; Conditions</h1>
        <p className="lead">Last updated: December 2026</p>
      </PageHero>
      <section className="section">
        <div className="container prose">
          <p>These terms apply to your use of www.axcennconsulting.com (the &ldquo;website&rdquo;), operated by AXCENN CONSULTING (&ldquo;AXCENN&rdquo;, &ldquo;we&rdquo;), an India-based recruitment company headquartered in Hyderabad, Telangana, India. By using the website you agree to these terms.</p>
          <h2>About our services</h2>
          <p>AXCENN provides permanent (direct-hire) recruitment support to employers hiring in the United States. We do not provide US payroll, employer-of-record, contract staffing or workforce management services.</p>
          <h2>Website information</h2>
          <p>The content on this website is general information about our services. It does not form an offer or a contract. Any recruitment engagement, including contingency-based recruitment, is governed only by a separate written recruitment agreement signed by both parties, setting out the agreed commercial terms.</p>
          <h2>Enquiries</h2>
          <p>Submitting a hiring enquiry does not create a contract or oblige either party to proceed. You agree that the information you submit is accurate and that you are authorized to share it on behalf of your organization. We handle enquiry information as described in our <Link href="/privacy">Privacy Policy</Link>.</p>
          <h2>Acceptable use</h2>
          <p>You must not misuse the website, including by submitting false or automated enquiries, attempting to gain unauthorized access to any part of the website or its systems, or interfering with its operation.</p>
          <h2>Intellectual property</h2>
          <p>The AXCENN name, logo and website content belong to AXCENN CONSULTING or its licensors. You may not reuse them without our written permission.</p>
          <h2>Limitation of liability</h2>
          <p>We aim to keep the website accurate and available, but we provide it &ldquo;as is&rdquo; without warranties of any kind. To the extent permitted by law, AXCENN is not liable for any loss arising from your use of the website or reliance on its content.</p>
          <h2>Governing law</h2>
          <p>These terms are governed by the laws of India, and the courts of Hyderabad, Telangana have jurisdiction, unless a signed recruitment agreement states otherwise.</p>
          <h2>Contact</h2>
          <p>Questions about these terms can be sent to <a href="mailto:admin@axcennconsulting.com">admin@axcennconsulting.com</a>.</p>
        </div>
      </section>
    </>
  );
}
