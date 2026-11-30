import React, { useState } from 'react';
import { X, CheckCircle, MessageSquare } from 'lucide-react';
import { PROGRAMMES_DATA } from '../data/departmentData';

export default function CounsellingModal({ isOpen, onClose, defaultCourse }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: defaultCourse || 'B.Sc. Catering & Hotel Administration',
    campus: 'Chennai'
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full bg-white border border-stone-300 rounded-sm p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-[#8A4938] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <CheckCircle className="w-12 h-12 text-[#8A4938] mx-auto" />
            <h3 className="font-serif text-2xl text-[#171D19]">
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
              <h3 className="font-serif text-2xl text-[#171D19]">
                Get Free Counselling
              </h3>
              <p className="text-xs text-stone-600 mt-1 font-sans">
                Reply within one working day. Speak directly with our admissions counsellors.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase text-stone-700 mb-1 font-medium">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-stone-700 mb-1 font-medium">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-stone-700 mb-1 font-medium">
                    Preferred Campus
                  </label>
                  <select
                    value={formData.campus}
                    onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                    className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none"
                  >
                    <option value="Chennai">Chennai</option>
                    <option value="Coimbatore">Coimbatore</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-stone-700 mb-1 font-medium">
                    Programme
                  </label>
                  <select
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                    className="w-full px-3 py-2.5 bg-[#FAF8F5] border border-stone-300 rounded-sm text-xs text-[#171D19] focus:border-[#8A4938] focus:bg-white focus:outline-none"
                  >
                    {PROGRAMMES_DATA.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title.split(' ')[0]} {p.title.split(' ')[1]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#171D19] hover:bg-[#8A4938] text-white font-mono text-xs uppercase tracking-wider font-semibold rounded-sm transition-all shadow-sm"
                >
                  Request Call Back
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
