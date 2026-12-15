export const SITE_URL = 'https://www.axcennconsulting.com';
const SOCIAL_IMAGE = '/assets/9MkCHcnR2jPfHgTyNmkWmD6xLU.png';

/** Page metadata: title, description, canonical address and social cards. */
export function pageMeta({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true },
    openGraph: { type: 'website', siteName: 'AXCENN CONSULTING', title, description, url: path, images: [SOCIAL_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [SOCIAL_IMAGE] }
  };
}

/* ---- structured data (schema.org) ---- */
const US = { '@type': 'Country', name: 'United States' };
const PROVIDER = { '@type': 'Organization', name: 'AXCENN CONSULTING', url: `${SITE_URL}/` };

export const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#org`,
  name: 'AXCENN CONSULTING',
  url: `${SITE_URL}/`,
  logo: SITE_URL + SOCIAL_IMAGE,
  email: 'admin@axcennconsulting.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN' },
  areaServed: US,
  knowsAbout: ['Permanent recruitment', 'Construction recruitment', 'Manufacturing recruitment', 'Engineering recruitment', 'Logistics recruitment', 'Skilled trades recruitment']
};

export const breadcrumbs = (name, path) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name, item: SITE_URL + path }
  ]
});

export const service = (name, description) => ({
  '@type': 'Service', name, serviceType: 'Permanent recruitment', ...(description && { description }), areaServed: US, provider: PROVIDER
});
