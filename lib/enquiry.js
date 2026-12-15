// Enquiry form rules. The API checks everything again: keep these in step with backend/lib/enquiries.js.
export const INDUSTRY_OPTIONS = ['Construction', 'Manufacturing', 'Engineering', 'Logistics & Skilled Trades', 'Other'];
export const TIMELINE_OPTIONS = ['Immediately', 'Within 2 weeks', 'Within 30 days', 'Within 60 days', 'Future hiring requirement'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const clean = v => String(v || '').replace(/\s+/g, ' ').trim();

/** Each rule returns an error message, or '' when the value is fine. */
export const RULES = {
  fullName: v => {
    v = clean(v);
    if (!v) return 'Please enter your full name.';
    if (v.length < 2) return 'Name looks too short.';
    return /^[\p{L}][\p{L}\p{M}' .-]*$/u.test(v) ? '' : 'Please use letters only.';
  },
  company: v => {
    v = clean(v);
    if (!v) return 'Please enter your company name.';
    return v.length < 2 ? 'Company name looks too short.' : '';
  },
  email: v => {
    v = clean(v);
    if (!v) return 'Please enter your business email.';
    return EMAIL_RE.test(v) ? '' : 'Please enter a valid email address, e.g. name@company.com.';
  },
  phone: v => {
    v = clean(v);
    if (!v) return '';
    if (!/^\+?[\d\s().-]+$/.test(v)) return 'Use digits, spaces, dashes or brackets only.';
    const digits = v.replace(/\D/g, '').length;
    return digits < 7 || digits > 15 ? 'Please enter a valid phone number, including country code.' : '';
  },
  jobTitle: v => (clean(v).length >= 2 ? '' : 'Please enter the job title you are hiring for.'),
  industry: v => (INDUSTRY_OPTIONS.includes(v) ? '' : 'Please select an industry.'),
  location: v => (clean(v).length >= 2 ? '' : 'Please enter the hiring location (city and state).'),
  vacancies: v => {
    const n = Number(v);
    if (!String(v).trim()) return 'Please enter the number of vacancies.';
    return Number.isInteger(n) && n >= 1 && n <= 999 ? '' : 'Please enter a whole number between 1 and 999.';
  },
  timeline: v => (TIMELINE_OPTIONS.includes(v) ? '' : 'Please select your expected hiring timeline.'),
  requirements: v => (String(v || '').length > 2000 ? 'Please keep this under 2,000 characters.' : ''),
  consent: v => (v ? '' : 'Please tick this box so we can store and respond to your enquiry.')
};

export const EMPTY_ENQUIRY = {
  fullName: '', company: '', email: '', phone: '', jobTitle: '', industry: '', location: '', vacancies: '', timeline: '', requirements: '', consent: false
};

export function buildLead(v) {
  return {
    fullName: clean(v.fullName),
    company: clean(v.company),
    email: clean(v.email).toLowerCase(),
    phone: clean(v.phone),
    jobTitle: clean(v.jobTitle),
    industry: v.industry,
    location: clean(v.location),
    vacancies: Number(v.vacancies),
    timeline: v.timeline,
    requirements: v.requirements.trim(),
    consent: v.consent,
    page: window.location.pathname
  };
}

/** Sends an enquiry to the API. Throws an error with .status and, for rejected fields, .fields. */
export async function sendEnquiry(lead, honeypot) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...lead, company_website: honeypot }),
    signal: AbortSignal.timeout(90000)   // a sleeping backend can take about a minute to start
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) throw Object.assign(new Error(data.error || `HTTP ${res.status}`), { status: res.status, fields: data.fields, serverMessage: data.error });
  return data;
}
