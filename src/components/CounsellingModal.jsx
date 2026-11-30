import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle, MessageSquare } from 'lucide-react';
import { CONTENT } from '../data/hotelManagement.content';
import { submitLead } from '../utils/submitLead';

const PROGRAMMES = CONTENT.programmes.items;
const VALID_COURSES = PROGRAMMES.map((p) => p.title);

export default function CounsellingModal({ isOpen, onClose, defaultCourse, onSubmitLead }) {
  const closeBtnRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: VALID_COURSES.includes(defaultCourse) ? defaultCourse : VALID_COURSES[0],
    campus: 'Chennai',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setError('');
    if (defaultCourse && VALID_COURSES.includes(defaultCourse)) {
      setFormData((prev) => ({ ...prev, course: defaultCourse }));
    }
    const prevFocus = document.activeElement;
    const rafId = requestAnimationFrame(() => closeBtnRef.current?.focus());
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [isOpen, defaultCourse, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      const handler = onSubmitLead || submitLead;
      await handler({ ...formData, source: 'counselling-modal' });
      setSubmitted(true);
    } catch (err) {
      setError(err?.message || 'Unable to submit right now. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="counselling-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full bg-white border border-stone-300 rounded-sm p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-[#8A4938] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <CheckCircle className="w-12 h-12 text-[#8A4938] mx-auto" />
            <h3 id="counselling-modal-title" className="font-serif text-2xl text-[#171D19]">
              Enquiry Submitted Successfully
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 font-sans">
              Thank you, <strong className="text-[#171D19]">{formData.name}</strong>. Our admissions officer for {formData.campus} Campus will call you shortly on <strong>{formData.phone}</strong>.
            </p>
            <div className="pt-4 flex flex-col gap-2">
              <a
                href={`https://wa.me/919159499973?text=Hi%20ASET%2C%20I%20requested%20counselling%20for%20${encodeURIComponent(formData.course)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 bg-[#25D366] text-white font-mono text-xs uppercase tracking-wider font-semibold rounded-sm flex items-center justify-center gap-2 shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp Directly</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 text-xs font-mono text-stone-500 hover:text-stone-800"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A4938] block font-semibold">
                Admissions 2026–2027
              </span>
              <h3 id="counselling-modal-title" className="font-serif text-2xl text-[#171D19]">
                Get Free Counselling
              </h3>
              <p className="text-xs text-stone-600 mt-1 font-sans">
                Reply within one working day. Speak directly with our admissions counsellors.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="modal-name" className="block text-[11px] font-mono uppercase text-stone-700 mb-1 font-medium">
                  Full Name *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="modal-phone" className="block text-[11px] font-mono uppercase text-stone-700 mb-1 font-medium">
                  Mobile Number *
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="modal-campus" className="block text-[11px] font-mono uppercase text-stone-700 mb-1 font-medium">
                    Preferred Campus
                  </label>
                  <select
                    id="modal-campus"
                    value={formData.campus}
                    onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                    className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none"
                  >
                    <option value="Chennai">Chennai</option>
                    <option value="Coimbatore">Coimbatore</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="modal-course" className="block text-[11px] font-mono uppercase text-stone-700 mb-1 font-medium">
                    Programme
                  </label>
                  <select
                    id="modal-course"
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                    className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none"
                  >
                    {PROGRAMMES.map((p) => (
                      <option key={p.number} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <p className="text-xs text-[#DC2626] font-sans" role="alert">
                  {error}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-3 bg-[#171D19] hover:bg-[#8A4938] disabled:opacity-60 text-white font-mono text-xs uppercase tracking-wider font-semibold rounded-sm transition-all shadow-sm"
                >
                  {sending ? 'Sending...' : 'Request Call Back'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
