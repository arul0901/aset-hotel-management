import React, { useEffect, useRef, useState } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { submitLead } from '../utils/submitLead';
import RecaptchaV2 from './RecaptchaV2';
import './Hero.css';

// Google's public v2 test key is only used by the local development server.
const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY
  || (import.meta.env.DEV ? '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI' : '');
const leadEndpoint = import.meta.env.VITE_COUNSELLING_WEBHOOK_URL;

export default function Hero({ onOpenCounselling }) {
  const videoRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: CONTENT.programmes.items[0].title,
    campus: 'Chennai',
  });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaResetKey, setCaptchaResetKey] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobilePreference = window.matchMedia('(max-width: 600px)');
    const video = videoRef.current;
    const syncPlayback = () => {
      if (motionPreference.matches) video?.pause();
      else video?.play().catch(() => {});
    };
    const switchVideo = () => video?.load();

    syncPlayback();
    video?.addEventListener('loadeddata', syncPlayback);
    motionPreference.addEventListener('change', syncPlayback);
    mobilePreference.addEventListener('change', switchVideo);
    return () => {
      video?.removeEventListener('loadeddata', syncPlayback);
      motionPreference.removeEventListener('change', syncPlayback);
      mobilePreference.removeEventListener('change', switchVideo);
    };
  }, []);

  const openCounselling = () => {
    if (onOpenCounselling) onOpenCounselling();
    else document.getElementById('counselling')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!captchaToken) {
      setError('Please complete the CAPTCHA verification.');
      return;
    }
    setSending(true);
    try {
      await submitLead({ ...formData, captchaToken, source: 'hero-form' });
      setSubmitted(true);
    } catch (err) {
      setError(err?.message || 'Unable to submit right now. Please try again.');
      setCaptchaResetKey((key) => key + 1);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="aset-hero" aria-label="Hotel Management at ASET">
      <div className="ah-banner">
        <video ref={videoRef} className="ah-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          <source src="/assets/aset-mbbanner.mp4" media="(max-width: 600px)" type="video/mp4" />
          <source src="/assets/aset-banner.mp4" type="video/mp4" />
        </video>
        <div className="ah-shade" />
        <div className="ah-journey" id="journey">
          <div className="ah-hero">
            <div className="ah-copy">
              <h1 className="ah-title">
                Hotel Management <br />
                <em className="text-aset-gradient">Chennai &amp; Coimbatore</em>
              </h1>
              <p className="ah-chips">B.Sc · MBA · Short Courses</p>
              <p className="ah-lead">
                Hands-on training, internships and placement support for your hospitality career.
              </p>
              <div className="ah-cta">
                <button type="button" className="ah-btn ah-btn--primary" onClick={openCounselling}>Apply Now</button>
                <a className="ah-btn ah-btn--ghost" href="/assets/aset-2026.pdf" download="aset-2026.pdf">
                  Download Brochure
                </a>
              </div>
            </div>
            <div className="ah-form-card">
              <h2>Get Free Counselling</h2>
              {submitted ? (
                <p className="ah-form-success" role="status">
                  Thank you, {formData.name}. Our admissions team will call you shortly.
                </p>
              ) : (
                <>
                  <p>Reply within one working day</p>
                  <form onSubmit={handleSubmit} className="ah-form">
                    <label htmlFor="hero-name">Full name</label>
                    <input
                      id="hero-name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Full name"
                      value={formData.name}
                      onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    />
                    <label htmlFor="hero-phone">Mobile number</label>
                    <input
                      id="hero-phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="Mobile (+91)"
                      value={formData.phone}
                      onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
                    />
                    <label htmlFor="hero-course">Programme</label>
                    <select
                      id="hero-course"
                      value={formData.course}
                      onChange={(event) => setFormData({ ...formData, course: event.target.value })}
                    >
                      {CONTENT.programmes.items.map((programme) => (
                        <option key={programme.number} value={programme.title}>{programme.title}</option>
                      ))}
                    </select>
                    <label htmlFor="hero-campus">Preferred campus</label>
                    <select
                      id="hero-campus"
                      value={formData.campus}
                      onChange={(event) => setFormData({ ...formData, campus: event.target.value })}
                    >
                      <option value="Chennai">Chennai</option>
                      <option value="Coimbatore">Coimbatore</option>
                    </select>
                    <RecaptchaV2
                      siteKey={recaptchaSiteKey}
                      onChange={setCaptchaToken}
                      onError={setError}
                      resetKey={captchaResetKey}
                    />
                    {recaptchaSiteKey && !leadEndpoint && (
                      <p className="ah-captcha-notice" role="alert">
                        
                      </p>
                    )}
                    {error && <p className="ah-form-error" role="alert">{error}</p>}
                    <button type="submit" disabled={sending || !recaptchaSiteKey || !leadEndpoint}>
                      {sending ? 'Sending...' : 'Request a Call Back'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
