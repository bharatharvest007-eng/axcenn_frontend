'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/content';
import { EMPTY_ENQUIRY, INDUSTRY_OPTIONS, RULES, TIMELINE_OPTIONS, buildLead, clean, sendEnquiry } from '@/lib/enquiry';

const MIN_FILL_MS = 3000;              // spam: submissions faster than this are stopped
const DUPLICATE_WINDOW_MS = 120000;    // block an identical resubmission for 2 minutes

function Field({ id, name, label, required, wide, form, children }) {
  const error = form.errors[name];
  const valid = form.checked[name] && !error && clean(form.values[name]);
  return (
    <div className={['f-field', wide && 'full', error && 'has-error', valid && 'is-valid'].filter(Boolean).join(' ')}>
      <label htmlFor={id}>{label} {required ? <span className="req" aria-hidden="true">*</span> : <span className="opt">Optional</span>}</label>
      {children}
      <p className="f-err" id={`${id}Err`}>{error}</p>
    </div>
  );
}

/** Employer hiring enquiry form. `industry` pre-selects the industry. */
export default function EnquiryForm({ industry = '' }) {
  const initial = { ...EMPTY_ENQUIRY, industry };
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [checked, setChecked] = useState({});
  const [alert, setAlert] = useState('');
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [sent, setSent] = useState(null);
  const formRef = useRef(null);
  const doneRef = useRef(null);
  const openedAt = useRef(0);
  const lastSent = useRef({ key: '', at: 0 });
  const refocus = useRef(false);

  // Submitting stays off until the page is interactive, so details never end up in the page address.
  useEffect(() => { openedAt.current = Date.now(); setReady(true); }, []);

  useEffect(() => {
    if (sent) {
      const done = doneRef.current;
      done.focus({ preventScroll: true });
      const top = done.getBoundingClientRect().top + window.scrollY - 100;
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
    } else if (refocus.current) {
      refocus.current = false;
      focusField('fullName');
    }
  }, [sent]);

  const focusField = name => formRef.current.elements.namedItem(name)?.focus();
  const check = (name, value) => {
    const message = RULES[name](value);
    setErrors(e => ({ ...e, [name]: message }));
    setChecked(c => ({ ...c, [name]: true }));
    return message;
  };
  const change = e => {
    const { name, type, tagName } = e.target;
    const value = type === 'checkbox' ? e.target.checked : e.target.value;
    setValues(v => ({ ...v, [name]: value }));
    setAlert('');
    if (errors[name] || tagName === 'SELECT' || type === 'checkbox') check(name, value);
  };
  const blur = e => {
    const { name, value } = e.target;
    if (clean(value) || errors[name]) check(name, value);
  };
  const bind = (id, name) => ({
    id, name, value: values[name], onChange: change, onBlur: blur,
    'aria-describedby': `${id}Err`, 'aria-invalid': checked[name] ? Boolean(errors[name]) : undefined
  });

  const reset = () => { setValues(initial); setErrors({}); setChecked({}); setAlert(''); };

  async function submit(e) {
    e.preventDefault();
    if (busy || !ready) return;
    setAlert('');
    const lead = buildLead(values);
    const honeypot = formRef.current.elements.namedItem('company_website').value;
    if (honeypot) { setSent({ lead }); return; }                           // looks normal to bots, sends nothing
    if (Date.now() - openedAt.current < MIN_FILL_MS) { setAlert('Please review your details, then submit again.'); return; }

    const invalid = Object.keys(RULES).filter(name => check(name, values[name]));
    if (invalid.length) { setAlert('Please review the highlighted fields.'); focusField(invalid[0]); return; }

    const key = [lead.email, lead.jobTitle, lead.location, lead.vacancies].join('|').toLowerCase();
    if (key === lastSent.current.key && Date.now() - lastSent.current.at < DUPLICATE_WINDOW_MS) {
      setAlert('This enquiry has just been submitted. Please wait a moment before sending it again.');
      return;
    }

    setBusy(true);
    try {
      const { ref } = await sendEnquiry(lead, honeypot);
      lastSent.current = { key, at: Date.now() };
      (window.dataLayer = window.dataLayer || []).push({ event: 'generate_lead', lead_industry: lead.industry, lead_timeline: lead.timeline });
      setSent({ lead, ref });
      reset();
    } catch (err) {
      const rejected = Object.keys(err.fields || {}).filter(name => RULES[name]);
      if (rejected.length) {
        setErrors(old => ({ ...old, ...Object.fromEntries(rejected.map(name => [name, err.fields[name]])) }));
        setAlert(err.serverMessage || 'Please review the highlighted fields.');
        focusField(rejected[0]);
      } else if (err.status === 429) {
        setAlert(err.serverMessage);
      } else if (err.name === 'TimeoutError') {
        setAlert(`The request timed out. Please check your connection and try again, or email us at ${CONTACT_EMAIL}.`);
      } else {
        setAlert(`We could not submit your enquiry just now. Your details are still here — please try again, or email us at ${CONTACT_EMAIL}.`);
      }
    } finally {
      setBusy(false);
    }
  }

  const form = { values, errors, checked };
  const options = list => list.map(o => <option key={o} value={o}>{o}</option>);

  return (
    <div className="form-card">
      <div hidden={Boolean(sent)}>
        <h3>Employer Hiring Enquiry</h3>
        <p className="form-sub">Tell us about the role you need to fill. Fields marked <span aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.</p>
        <div className="f-alert" role="alert" hidden={!alert}>{alert}</div>
        <form id="eqForm" ref={formRef} onSubmit={submit} noValidate>
          <div className="f-grid">
            <Field id="eqName" name="fullName" label="Full Name" required form={form}>
              <input {...bind('eqName', 'fullName')} type="text" autoComplete="name" maxLength={100} required />
            </Field>
            <Field id="eqCompany" name="company" label="Company Name" required form={form}>
              <input {...bind('eqCompany', 'company')} type="text" autoComplete="organization" maxLength={120} required />
            </Field>
            <Field id="eqEmail" name="email" label="Business Email" required form={form}>
              <input {...bind('eqEmail', 'email')} type="email" autoComplete="email" inputMode="email" maxLength={160} required placeholder="name@company.com" />
            </Field>
            <Field id="eqPhone" name="phone" label="Contact Number" form={form}>
              <input {...bind('eqPhone', 'phone')} type="tel" autoComplete="tel" inputMode="tel" maxLength={24} placeholder="+1 555 123 4567" />
            </Field>
            <Field id="eqJob" name="jobTitle" label="Job Title (position to fill)" required form={form}>
              <input {...bind('eqJob', 'jobTitle')} type="text" maxLength={120} required placeholder="e.g. Project Manager, CNC Machinist" />
            </Field>
            <Field id="eqIndustry" name="industry" label="Industry" required form={form}>
              <select {...bind('eqIndustry', 'industry')} required><option value="" disabled>Select industry</option>{options(INDUSTRY_OPTIONS)}</select>
            </Field>
            <Field id="eqLocation" name="location" label="Hiring Location" required form={form}>
              <input {...bind('eqLocation', 'location')} type="text" maxLength={120} required placeholder="City, State" />
            </Field>
            <Field id="eqVacancies" name="vacancies" label="Number of Vacancies" required form={form}>
              <input {...bind('eqVacancies', 'vacancies')} type="number" inputMode="numeric" min={1} max={999} step={1} required placeholder="e.g. 3" />
            </Field>
            <Field id="eqTimeline" name="timeline" label="Expected Hiring Timeline" required wide form={form}>
              <select {...bind('eqTimeline', 'timeline')} required><option value="" disabled>Select timeline</option>{options(TIMELINE_OPTIONS)}</select>
            </Field>
            <Field id="eqReq" name="requirements" label="Additional Requirements" wide form={form}>
              <textarea {...bind('eqReq', 'requirements')} rows={4} maxLength={2000} placeholder="Experience, certifications, shift, salary range or anything else we should know" />
            </Field>
          </div>
          <div className="f-hp" aria-hidden="true">
            <label htmlFor="eqWebsite">Leave this field empty</label>
            <input id="eqWebsite" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <div className={errors.consent ? 'f-consent-wrap has-error' : 'f-consent-wrap'}>
            <label className="f-consent" htmlFor="eqConsent">
              <input id="eqConsent" name="consent" type="checkbox" checked={values.consent} onChange={change} required aria-describedby="eqConsentErr" aria-invalid={errors.consent ? true : undefined} />
              <span>I agree that AXCENN CONSULTING may store and use these details to respond to my hiring enquiry, as described in the <Link href="/privacy" target="_blank" rel="noopener">Privacy Policy</Link>.<span className="sr-only"> Required.</span></span>
            </label>
            <p className="f-err" id="eqConsentErr">{errors.consent}</p>
          </div>
          <p className="f-privacy">We do not sell your information. Enquiries are stored securely and shared only with the AXCENN team.</p>
          <button type="submit" className={`btn btn-noise btn-lg f-submit${busy ? ' is-loading' : ''}`} disabled={busy || !ready} aria-busy={busy}>
            <span className="f-submit-label">{busy ? 'Submitting…' : 'Submit Hiring Enquiry'}</span><span className="spinner" aria-hidden="true" />
          </button>
        </form>
      </div>
      <div className="f-done" ref={doneRef} tabIndex={-1} aria-live="polite" hidden={!sent}>
        {sent && (
          <>
            <div className="f-check" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" /><path d="M15 27l7 7 15-16" /></svg></div>
            <h3>Thank you, {sent.lead.fullName.split(' ')[0]}.</h3>
            <p>Your hiring enquiry for <strong>{sent.lead.jobTitle}</strong> has been submitted{sent.ref ? ` (reference #${sent.ref})` : ''}. The AXCENN team will review it and reply to {sent.lead.email}.</p>
            <button type="button" className="f-link" onClick={() => { lastSent.current = { key: '', at: 0 }; refocus.current = true; reset(); setSent(null); }}>Submit another enquiry</button>
          </>
        )}
      </div>
    </div>
  );
}
