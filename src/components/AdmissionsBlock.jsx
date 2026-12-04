import React, { useState, useEffect } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { submitLead } from '../utils/submitLead';
import { Phone, MapPin, MessageSquare, CheckCircle, ArrowUpRight, ExternalLink } from 'lucide-react';

const VALID_COURSES = CONTENT.programmes.items.map((p) => p.title);

export default function AdmissionsBlock({ preselectedCourse, onSubmitLead }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: VALID_COURSES.includes(preselectedCourse) ? preselectedCourse : VALID_COURSES[0],
    campus: 'Chennai'
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (preselectedCourse && VALID_COURSES.includes(preselectedCourse)) {
      setFormData((prev) => ({ ...prev, course: preselectedCourse }));
    }
  }, [preselectedCourse]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      const handler = onSubmitLead || submitLead;
      await handler({ ...formData, source: 'admissions-block' });
      setSubmitted(true);
    } catch (err) {
      setError(err?.message || 'Unable to submit right now. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const { badge, subheading, campuses, siteLinks } = CONTENT.admissions;

  return (
    <section id="counselling" className="py-12 sm:py-24 lg:py-32 bg-[#FAF8F5] border-t border-stone-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-8 sm:mb-16">
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] sm:tracking-[0.3em] text-[#DC2626] uppercase block mb-2 sm:mb-3 font-bold">
            {badge}
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#111827] font-normal leading-tight">
            Start your <span className="italic font-semibold text-aset-gradient">HOSPITALITY</span> journey with ASET.
          </h2>
          <p className="text-xs sm:text-base text-stone-600 font-sans mt-2.5 sm:mt-4">
            {subheading}
          </p>
        </div>

        {/* Form and Campus Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">
          {/* Left Column: The Central Counselling Form (id="counselling") */}
          <div className="lg:col-span-7 bg-white border-t-4 border-t-[#DC2626] border border-stone-200 rounded-sm p-4 sm:p-10 shadow-lg">
            <div className="mb-6">
              <span className="text-[10px] font-mono tracking-widest text-[#0284C7] uppercase block font-bold mb-1">
                Admissions Call Back Request
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#111827]">
                Get Free Counselling
              </h3>
              <p className="text-xs text-stone-600 font-sans mt-1">
                Reply within one working day. Speak directly with a dedicated hospitality admissions mentor.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 text-center space-y-4 bg-[#FAF8F5] border border-[#8A4938] rounded-sm animate-fadeIn">
                <CheckCircle className="w-12 h-12 text-[#8A4938] mx-auto" />
                <h4 className="font-serif text-2xl text-[#171D19]">
                  Thank You, {formData.name}!
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 font-sans max-w-md mx-auto">
                  Your enquiry for <strong className="text-[#8A4938]">{formData.course}</strong> at our <strong className="text-[#8A4938]">{formData.campus} Campus</strong> has been received. Our counsellor will call you shortly on <strong>{formData.phone}</strong>.
                </p>
                <div className="pt-2">
                  <a
                    href="https://wa.me/919159499973?text=Hi%2C%20I%20just%20submitted%20the%20admissions%20form%20for%20Hotel%20Management."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-mono text-xs uppercase tracking-wider font-semibold rounded-sm shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Connect on WhatsApp Now</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="adm-name" className="block text-xs font-mono uppercase tracking-wider text-stone-700 mb-1.5 font-medium">
                      Your Full Name *
                    </label>
                    <input
                      id="adm-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-phone" className="block text-xs font-mono uppercase tracking-wider text-stone-700 mb-1.5 font-medium">
                      Mobile Number *
                    </label>
                    <input
                      id="adm-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="adm-email" className="block text-xs font-mono uppercase tracking-wider text-stone-700 mb-1.5 font-medium">
                      Email Address
                    </label>
                    <input
                      id="adm-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="rahul@example.com"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="adm-campus" className="block text-xs font-mono uppercase tracking-wider text-stone-700 mb-1.5 font-medium">
                      Preferred Campus
                    </label>
                    <select
                      id="adm-campus"
                      value={formData.campus}
                      onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none transition-colors"
                    >
                      <option value="Chennai">Chennai Campus (Irulapalayam)</option>
                      <option value="Coimbatore">Coimbatore Campus (Saravanampatti)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="adm-course" className="block text-xs font-mono uppercase tracking-wider text-stone-700 mb-1.5 font-medium">
                    Course Interested In
                  </label>
                  <select
                    id="adm-course"
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none transition-colors"
                  >
                    {CONTENT.programmes.items.map((p) => (
                      <option key={p.number} value={p.title}>
                        {p.title} ({p.duration})
                      </option>
                    ))}
                  </select>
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
                    className="w-full py-4 bg-[#171D19] hover:bg-[#8A4938] disabled:opacity-60 text-white font-mono text-xs uppercase tracking-widest font-semibold rounded-sm transition-all shadow-md group flex items-center justify-center gap-2"
                  >
                    <span>{sending ? 'Sending...' : 'Request a Call Back'}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                  <p className="text-[11px] font-mono text-center text-stone-500 mt-3">
                    Direct Official Admissions Helpline: 91594 99973.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Two Campus Cards with Google Maps links */}
          <div className="lg:col-span-5 space-y-6">
            {campuses.map((camp) => (
              <div
                key={camp.name}
                className="p-6 bg-white border border-stone-300 rounded-sm shadow-xs space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl text-[#171D19] font-semibold">
                    {camp.name}
                  </span>
                  <a
                    href={camp.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[#8A4938] hover:underline"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-stone-700 font-sans">
                  <MapPin className="w-4 h-4 text-[#8A4938] shrink-0 mt-0.5" />
                  <span>{camp.address}</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs text-[#171D19] font-mono font-medium">
                  <Phone className="w-4 h-4 text-[#8A4938] shrink-0" />
                  <span>Call: {camp.displayPhones.join(' / ')}</span>
                </div>

                <div className="pt-2 flex items-center gap-2.5">
                  <a
                    href={camp.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-[#128C7E] text-xs font-mono font-semibold rounded-sm text-center transition-colors"
                  >
                    WhatsApp Campus
                  </a>
                  <a
                    href={`tel:${camp.phones[0]}`}
                    className="py-2 px-4 bg-stone-100 hover:bg-stone-200 text-[#171D19] text-xs font-mono font-medium rounded-sm transition-colors"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            ))}

            {/* Quick Site Links Strip */}
            <div className="p-5 bg-white border border-stone-200 rounded-sm">
              <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 block mb-3 font-semibold">
                Official College Admissions Links:
              </span>
              <div className="flex flex-wrap gap-2">
                {siteLinks.map((sLink) => (
                  <a
                    key={sLink.text}
                    href={sLink.url}
                    className="px-3 py-1.5 bg-[#FAF8F5] border border-stone-200 hover:border-[#8A4938] text-xs font-mono text-stone-700 hover:text-[#8A4938] rounded-sm transition-colors"
                  >
                    {sLink.text}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
