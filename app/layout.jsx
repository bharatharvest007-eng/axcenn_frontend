import { IBM_Plex_Sans, Plus_Jakarta_Sans, Urbanist } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SiteEffects from '@/components/SiteEffects';
import { SITE_URL } from '@/lib/seo';
import './globals.css';

const head = Urbanist({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-head', display: 'swap' });
const body = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' });
const ui = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-ui', display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: '/assets/wVH18TKQLB3CPK98PQD71B2o.png', apple: '/assets/hawXQqpvFM4l8TdQsfGR9C50.png' }
  // Google Search Console: add the code here, e.g.  verification: { google: 'YOUR-CODE' }
};

export const viewport = { themeColor: '#050505' };

// Without JavaScript nothing can fade in, so show everything and point visitors to email instead of the form.
const NO_JS = '.svc-pane[hidden]{display:flex!important;margin-top:40px}#eqForm{display:none}';

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`${head.variable} ${body.variable} ${ui.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Scroll reveals only hide content when JavaScript is running (.js in globals.css). */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <noscript><style dangerouslySetInnerHTML={{ __html: NO_JS }} /></noscript>
        {/* Analytics: add the Google Analytics 4 or Tag Manager script here (next/script). The site already pushes
            cta_click and generate_lead events to window.dataLayer. */}
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SiteEffects />
      </body>
    </html>
  );
}
