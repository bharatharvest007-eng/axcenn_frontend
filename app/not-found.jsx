import Link from 'next/link';
import { PageHero } from '@/components/sections';

export const metadata = {
  title: 'Page Not Found | AXCENN CONSULTING',
  description: 'The page you were looking for could not be found.'
};

export default function NotFound() {
  return (
    <PageHero style={{ borderBottom: 0, minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <span className="eyebrow">Error 404</span>
      <h1>Page not found</h1>
      <p className="lead">The page you were looking for has moved or no longer exists.</p>
      <div className="btn-row">
        <Link href="/" className="btn btn-noise btn-lg">Back to Home</Link>
        <Link href="/contact#enquiry" className="btn btn-ghost btn-lg">Discuss a Hiring Requirement</Link>
      </div>
    </PageHero>
  );
}
