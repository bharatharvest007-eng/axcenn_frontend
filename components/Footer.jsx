import Link from 'next/link';
import { INDUSTRIES } from '@/lib/industries';
import { CONTACT_EMAIL } from '@/lib/content';
import Year from './Year';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/assets/logo.svg" alt="AXCENN CONSULTING" className="footer-logo" width="136" height="32" loading="lazy" />
            <p>AXCENN CONSULTING is an India-based recruitment company, headquartered in Hyderabad, supporting US employers with permanent recruitment across Construction, Manufacturing, Engineering and Logistics &amp; Skilled Trades.</p>
            <p className="footer-tagline">Empowering Intelligence, Elevating Talent</p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/#industries-d">Industries</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/#process">Recruitment Process</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Industries</h4>
            <ul>{INDUSTRIES.map(i => <li key={i.slug}><Link href={`/${i.slug}`}>{i.name}</Link></li>)}</ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>AXCENN CONSULTING</li>
              <li>Hyderabad, Telangana, India</li>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li><a href="https://www.axcennconsulting.com/">www.axcennconsulting.com</a></li>
              {/* Add the verified business phone number here, e.g. <li><a href="tel:+91XXXXXXXXXX">+91 XXXXX XXXXX</a></li> */}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; <Year /> AXCENN CONSULTING. An India-based recruitment company serving US employers.</p>
          <p><Link href="/privacy">Privacy Policy</Link> &middot; <Link href="/terms">Terms &amp; Conditions</Link></p>
        </div>
      </div>
    </footer>
  );
}
