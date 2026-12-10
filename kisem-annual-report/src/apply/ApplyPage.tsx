// foxauditiitgn.com/apply: the "Apply for an audit" form. Answers are sent to a Google Apps Script
// web app (apply/apps-script.gs) that adds one row to the KISEM response sheet.
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { APPLY_ENDPOINT, CONTACT } from '../site/content';
import { KEYS, SECTIONS, type Field } from './fields';
import './apply.css';

type Status = { kind: 'idle' | 'sending' } | { kind: 'done'; ref: string } | { kind: 'error'; text: string };

/** Ten digits starting 6-9 after taking away spaces, dashes and a leading +91 / 0. */
function mobileOk(v: string) {
  const d = v.replace(/[\s-]/g, '').replace(/^(\+?91|0)(?=\d{10}$)/, '');
  return /^[6-9]\d{9}$/.test(d);
}

function Input({ f }: { f: Field }) {
  const id = `f-${f.key}`;
  const common = { id, name: f.key, required: f.required, placeholder: f.placeholder };
  if (f.type === 'textarea') return <textarea {...common} rows={3} maxLength={f.max} />;
  if (f.type === 'select') return (
    <select {...common} defaultValue="">
      <option value="" disabled>Choose…</option>
      {f.options!.map(o => <option key={o}>{o}</option>)}
    </select>
  );
  if (f.type === 'checks') return (
    <div className="ap-checks" role="group" aria-labelledby={`${id}-l`}>
      {f.options!.map(o => (
        <label key={o} className="ap-check"><input type="checkbox" name={f.key} value={o} /><span>{o}</span></label>
      ))}
    </div>
  );
  return (
    <input {...common} type={f.type === 'number' ? 'text' : f.type} inputMode={f.type === 'number' ? 'numeric' : undefined}
      pattern={f.type === 'number' ? '[0-9]+([.][0-9]+)?' : f.pattern} maxLength={f.max}
      autoComplete={f.key === 'name' ? 'name' : f.key === 'email' ? 'email' : f.key === 'phone' ? 'tel' : f.key === 'company' ? 'organization' : 'off'} />
  );
}

export default function ApplyPage() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const opened = useRef(0);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => { opened.current = Date.now(); document.title = 'Apply for an energy audit | KISEM, IIT Gandhinagar'; }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const phone = form.elements.namedItem('phone') as HTMLInputElement;
    phone.setCustomValidity(mobileOk(phone.value) ? '' : 'Please enter a 10-digit mobile number.');
    if (!form.reportValidity()) return;
    if (!fd.get('consent')) return;

    const answers: Record<string, string> = {};
    for (const k of KEYS) answers[k] = fd.getAll(k).map(v => String(v).trim()).filter(Boolean).join(', ');
    answers.udyam = answers.udyam.toUpperCase();

    if (!APPLY_ENDPOINT) {
      setStatus({ kind: 'error', text: `The form is not connected yet. Please e-mail these details to ${CONTACT.email}.` });
      return;
    }
    setStatus({ kind: 'sending' });
    try {
      // text/plain keeps this a "simple" request, so the browser sends it straight to Google
      // without a CORS preflight, which Apps Script cannot answer.
      const res = await fetch(APPLY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ answers, consent: true, website: String(fd.get('website') || ''), seconds: Math.round((Date.now() - opened.current) / 1000) }),
      });
      const out = await res.json().catch(() => null);
      if (!res.ok || !out?.ok) throw new Error(out?.error || `HTTP ${res.status}`);
      setStatus({ kind: 'done', ref: out.ref || '' });
      form.reset();
    } catch {
      setStatus({ kind: 'error', text: `Your application could not be sent. Please check your internet and try again, or e-mail ${CONTACT.email}.` });
    }
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="ap">
      <header className="ap-bar">
        <a href="/" className="ap-brand" aria-label="KISEM, IIT Gandhinagar home">
          <img src="/brand/kisem.png" alt="" width={36} height={36} />
          <span><b>KISEM</b> · IIT Gandhinagar</span>
        </a>
        <a href="/" className="ap-back">Main website</a>
      </header>

      <main className="ap-main" ref={top}>
        <p className="ap-kicker">Kotak IIT Madras Save Energy Mission</p>
        <h1>Apply for an energy audit</h1>
        <p className="ap-lead">
          KISEM engineers from IIT Gandhinagar visit MSME plants in Gujarat, Rajasthan and Daman, measure where energy is
          used and lost, and give a report with every saving costed. Fill in this form and our team will call you to plan the visit.
        </p>

        {status.kind === 'done' ? (
          <section className="ap-done" role="status">
            <h2>Thank you, we have your application</h2>
            {status.ref && <p className="ap-ref">Reference number <b>{status.ref}</b></p>}
            <p>Our team will call the contact person to plan the visit. Questions? Call {CONTACT.phones[0].phone} or write to {CONTACT.email}.</p>
            <div className="ap-row">
              <a href="/" className="ap-btn">Back to the website</a>
              <button type="button" className="ap-btn ghost" onClick={() => setStatus({ kind: 'idle' })}>Apply for another plant</button>
            </div>
          </section>
        ) : (
          <form onSubmit={submit} noValidate={false}>
            {SECTIONS.map((s, i) => (
              <fieldset key={s.title} className="ap-card">
                <legend><span className="ap-num">{i + 1}</span>{s.title}</legend>
                <p className="ap-note">{s.note}</p>
                <div className="ap-grid">
                  {s.fields.map(f => (
                    <div key={f.key} className={`ap-field${f.half ? ' half' : ''}`}>
                      <label htmlFor={`f-${f.key}`} id={`f-${f.key}-l`}>
                        {f.label}{f.required && <span className="ap-req" aria-hidden> *</span>}
                        {f.hint && <small>{f.hint}</small>}
                      </label>
                      <Input f={f} />
                    </div>
                  ))}
                </div>
              </fieldset>
            ))}

            {/* Left empty by people; bots fill it in and the sheet script drops those rows. */}
            <div className="ap-hp" aria-hidden>
              <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>

            <div className="ap-card">
              <label className="ap-check consent">
                <input type="checkbox" name="consent" required />
                <span>I agree that KISEM, IIT Gandhinagar may keep these details and use them to contact me and plan the energy audit. They will not be shared outside the KISEM programme.</span>
              </label>
              {status.kind === 'error' && <p className="ap-err" role="alert">{status.text}</p>}
              <button type="submit" className="ap-btn big" disabled={status.kind === 'sending'}>
                {status.kind === 'sending' ? 'Sending…' : 'Submit application'}
              </button>
              <p className="ap-small">Fields marked * are needed. The audit is supported by Kotak Mahindra Bank under its CSR programme.</p>
            </div>
          </form>
        )}
      </main>

      <footer className="ap-foot">
        <span>{CONTACT.address}</span>
        <span>{CONTACT.email} · {CONTACT.phones.map(p => p.phone).join(' · ')}</span>
      </footer>
    </div>
  );
}
