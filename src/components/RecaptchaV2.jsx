import { useEffect, useRef } from 'react';

const SCRIPT_URL = 'https://www.google.com/recaptcha/api.js?onload=__asetRecaptchaReady&render=explicit';
let scriptPromise;

function loadRecaptcha() {
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      window.__asetRecaptchaReady = () => resolve(window.grecaptcha);
      script.src = SCRIPT_URL;
      script.async = true;
      script.defer = true;
      script.onerror = () => reject(new Error('Verification could not load. Please refresh and try again.'));
      document.head.appendChild(script);
    }).catch((error) => {
      scriptPromise = undefined;
      throw error;
    });
  }
  return scriptPromise;
}

export default function RecaptchaV2({ siteKey, onChange, onError, resetKey }) {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onChangeRef = useRef(onChange);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onChangeRef.current = onChange;
    onErrorRef.current = onError;
  }, [onChange, onError]);

  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;

    loadRecaptcha()
      .then((grecaptcha) => {
        if (cancelled || !containerRef.current || !grecaptcha?.render) return;
        widgetIdRef.current = grecaptcha.render(containerRef.current, {
          sitekey: siteKey,
          size: window.matchMedia('(max-width: 400px)').matches ? 'compact' : 'normal',
          callback: (token) => onChangeRef.current(token),
          'expired-callback': () => onChangeRef.current(''),
          'error-callback': () => {
            onChangeRef.current('');
            onErrorRef.current('Verification failed to load. Please retry the CAPTCHA.');
          },
        });
      })
      .catch((error) => {
        if (!cancelled) onErrorRef.current(error.message);
      });

    return () => { cancelled = true; };
  }, [siteKey]);

  useEffect(() => {
    if (widgetIdRef.current !== null && window.grecaptcha?.reset) {
      window.grecaptcha.reset(widgetIdRef.current);
      onChangeRef.current('');
    }
  }, [resetKey]);

  if (!siteKey) {
    return <p className="ah-captcha-notice" role="alert">Verification is not configured yet. Please call admissions to enquire.</p>;
  }

  return <div className="ah-captcha" ref={containerRef} aria-label="I'm not a robot verification" />;
}
