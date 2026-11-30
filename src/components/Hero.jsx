import React, { useEffect, useRef, useState } from 'react';
import './Hero.css';
import { initHeroScene } from './heroScene';

const COURSES = [
  'B.Sc. Catering & Hotel Administration',
  'B.Sc. Catering & Hotel Administration (Lateral Entry)',
  'MBA Hospitality Management',
  'Professional Diploma in Aviation & Hospitality Management',
];
const CAMPUSES = ['Chennai', 'Coimbatore'];
const ROOM_NAMES = ['Kitchen', 'Bakery', 'Restaurant & Bar', 'Front Office', 'Housekeeping', 'Tech & Safety', 'Overview'];

// One caption per room. Text comes from the live ASET Hotel Management page.
const CAPTIONS = [
  { kicker: '01 · KITCHEN', title: 'Modern Food Production Kitchen', text: 'Learn cooking, food production and culinary skills. Chef Mode: ON.' },
  { kicker: '02 · BAKERY', title: 'Bakery & Confectionery Lab', text: 'Bake, create and impress with hands-on bakery and pastry training.' },
  { kicker: '03 · RESTAURANT & BAR', title: 'Training Restaurant & Bar', text: 'Practise food and beverage service, dining and bar operations.' },
  { kicker: '04 · FRONT OFFICE', title: 'Front Office Lab', text: 'Learn reservations, guest check-in and check-out.' },
  { kicker: '05 · HOUSEKEEPING', title: 'Housekeeping Lab & Training Guest Room', text: 'Practise room management, cleanliness and hygiene standards.' },
  { kicker: '06 · TECH & SAFETY', title: 'Hospitality Technology & Food Safety', text: 'Computer training for hotel operations, plus food safety and hygiene training.' },
];

const EMPTY_FORM = { name: '', mobile: '', course: COURSES[0], campus: CAMPUSES[0] };

/** Splits a heading into masked words so each one can slide up in turn (pure CSS). */
function Words({ text }) {
  return text.split(' ').map((w, i) => (
    <React.Fragment key={i}>
      {i > 0 && ' '}
      <span className="ah-word"><span style={{ '--i': i }}>{w}</span></span>
    </React.Fragment>
  ));
}

/**
 * Props
 *  - onOpenCounselling?: () => void       open your own counselling modal instead of scrolling to the form
 *  - onSubmitLead?: (form) => Promise     send the lead to your backend; reject to show an error
 *  - formId?: string                      id of the form (anchor target), default "counselling"
 */
export default function Hero({ onOpenCounselling, onSubmitLead, formId = 'counselling' }) {
  const rootRef = useRef(null);
  const sceneRef = useRef(null);
  const resetTimer = useRef(0);
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle'); // idle | sending | done
  const [error, setError] = useState('');

  // Mount the 3D scene. initHeroScene builds its own <canvas> and returns a full cleanup.
  useEffect(() => {
    try {
      sceneRef.current = initHeroScene(rootRef.current);
    } catch (e) {
      console.warn('Hero scene failed to initialise:', e);
      rootRef.current?.classList.add('ah-no-webgl');
    }
    return () => {
      clearTimeout(resetTimer.current);
      sceneRef.current?.destroy();
      sceneRef.current = null;
    };
  }, []);

  const openCounselling = () => {
    if (onOpenCounselling) onOpenCounselling();
    else document.getElementById(formId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const digits = form.mobile.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
    if (!form.name.trim()) return setError('Please enter your name.');
    if (!/^[6-9]\d{9}$/.test(digits)) return setError('Please enter a valid 10-digit mobile number.');
    setError('');
    setStatus('sending');
    try {
      if (onSubmitLead) await onSubmitLead({ ...form, mobile: digits });
      setStatus('done');
      resetTimer.current = setTimeout(() => { setStatus('idle'); setForm(EMPTY_FORM); }, 4000);
    } catch {
      setStatus('idle');
      setError('Something went wrong. Please try again or call us.');
    }
  };

  return (
    <section className="aset-hero" ref={rootRef} aria-label="Hotel Management at ASET">
      {/* The WebGL <canvas> is created and removed by heroScene.js */}
      <div className="ah-shade ah-fixed" />
      <div className="ah-fade ah-fixed" />

      {/* Floor navigator */}
      <nav className="ah-rail ah-fixed" aria-label="Facility navigation">
        <div className="ah-bar" />
        {ROOM_NAMES.map((n, i) => (
          <button
            key={n}
            type="button"
            className="ah-dot"
            style={{ top: `${(i / 6) * 100}%` }}
            data-n={n}
            aria-label={`Go to ${n}`}
            onClick={() => sceneRef.current?.goTo(i)}
          />
        ))}
      </nav>
      <div className="ah-count ah-fixed" aria-hidden="true">01 / 06</div>

      <div className="ah-journey">
        <div className="ah-hero">
          <div>
            <p className="ah-eyebrow">
              Chennai &amp; Coimbatore · Department of Hotel Management &amp; Culinary Arts · Admissions open 2026-2027
            </p>
            <h1 className="ah-title">
              Hotel Management Courses <em>in Chennai &amp; Coimbatore</em>
            </h1>
            <p className="ah-chips">
              B.Sc Catering &amp; Hotel Administration
              <br />
              MBA Hospitality Management · Short Courses
            </p>
            <p className="ah-lead">
              Programmes designed to prepare Day One professionals for careers in hotels, resorts, restaurants,
              airlines, cruise lines and events, with hands-on training, internships and 100% placement support.
            </p>
            <div className="ah-cta">
              <button type="button" className="ah-btn ah-btn--primary" onClick={openCounselling}>Apply Now</button>
              <a className="ah-btn ah-btn--ghost" href="https://www.asetcollege.ac.in/brochures/aset-2026.pdf" target="_blank" rel="noopener noreferrer">
                Download Brochure
              </a>
            </div>
            <div className="ah-scroll"><i />Scroll to dive into the next room</div>
          </div>

          <form className="ah-card" id={formId} onSubmit={handleSubmit} noValidate>
            <h2>Get Free Counselling</h2>
            <p className="ah-card__sub">Reply within one working day</p>
            {status === 'done' ? (
              <div className="ah-success" role="status">
                <strong>Thank you, {form.name.trim().split(' ')[0]}!</strong>
                <span>Our academic counsellor will reach out shortly.</span>
              </div>
            ) : (
              <>
                <input placeholder="Full name" aria-label="Full name" autoComplete="name" value={form.name} onChange={set('name')} />
                <input placeholder="Mobile (+91)" aria-label="Mobile number" inputMode="tel" autoComplete="tel" value={form.mobile} onChange={set('mobile')} />
                <select aria-label="Course interested in" value={form.course} onChange={set('course')}>
                  {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <select aria-label="Preferred campus" value={form.campus} onChange={set('campus')}>
                  {CAMPUSES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                {error && <p className="ah-error" role="alert">{error}</p>}
                <button type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Request a Call Back'}
                </button>
              </>
            )}
          </form>
        </div>

        {/* Sticky caption stage: the scene toggles .on on the active caption */}
        <div className="ah-stage">
          {CAPTIONS.map((c) => (
            <div className="ah-cap" key={c.kicker}>
              <div className="ah-cap__n">{c.kicker}</div>
              <h3><Words text={c.title} /></h3>
              <p>{c.text}</p>
            </div>
          ))}
          <div className="ah-cap ah-cap--last">
            <div className="ah-cap__n">ASET · HOTEL MANAGEMENT</div>
            <h3><Words text="Six practical environments. One department." /></h3>
            <p>Each room sits inside the next. Hands-on training, internships and 100% placement support.</p>
            <div className="ah-cta">
              <button type="button" className="ah-btn ah-btn--primary" onClick={openCounselling}>Get Free Counselling</button>
              <a className="ah-btn ah-btn--ghost" href="https://wa.me/919159499973" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}