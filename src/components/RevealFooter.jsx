import React from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { ArrowUpRight, Phone } from 'lucide-react';

export default function RevealFooter({ onOpenCounselling }) {
  const { closingHeading, closingSubheading, ctaText, sections, copyright, credit } = CONTENT.footer;

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#FAF8F5] border-t border-stone-300 relative overflow-hidden pb-16 lg:pb-0">
      {/* Editorial closing banner */}
      <div className="py-10 sm:py-24 border-b border-stone-200 text-center relative bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] sm:tracking-[0.35em] text-[#8A4938] uppercase block mb-2 sm:mb-3 font-semibold">
            Department of Hotel Management &amp; Culinary Arts
          </span>
          <h2 className="font-serif text-2xl sm:text-6xl lg:text-7xl text-[#171D19] font-normal leading-tight tracking-tight mb-3 sm:mb-4">
            {closingHeading}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto font-sans mb-6 sm:mb-8">
            {closingSubheading}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => onOpenCounselling()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#171D19] hover:bg-[#8A4938] text-white font-mono text-xs uppercase tracking-wider font-semibold rounded-sm transition-all shadow-md group"
            >
              <span>{ctaText} — Request Counselling</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>
            <a
              href="tel:+919159499973"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 border border-stone-300 hover:border-[#171D19] bg-white text-[#171D19] font-mono text-xs uppercase tracking-wider rounded-sm transition-colors shadow-2xs font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#8A4938]" />
              <span>Call +91 91594 99973</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Departments Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-10">
          {/* Brand Summary */}
          <div className="col-span-2 lg:col-span-4 space-y-3 sm:space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={CONTENT.siteNav.emblem}
                alt="ASET College Crest"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="font-serif text-xl text-[#171D19] tracking-wide uppercase font-bold">
                  ASET COLLEGE
                </h3>
                <p className="text-[10px] font-mono text-[#8A4938] tracking-wider uppercase font-semibold">
                  Hotel Management &amp; Culinary Arts
                </p>
              </div>
            </div>
            <p className="text-xs text-stone-600 font-sans leading-relaxed">
              Chennai &amp; Coimbatore Campuses. World-class culinary production kitchens, bakery studios, mock front office, and 100% placement support.
            </p>
            <div className="text-xs font-mono text-stone-700">
              Placement Packages: <span className="text-[#8A4938] font-bold">₹2.64 LPA – ₹20 LPA</span>
            </div>
          </div>

          {/* Explore Column */}
          <div className="col-span-1 lg:col-span-3 space-y-2.5 sm:space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8A4938] block font-semibold">
              Explore
            </span>
            <ul className="space-y-2 text-xs font-mono text-stone-600">
              {sections.explore.map((link) => (
                <li key={link.text}>
                  <a href={link.url} className="hover:text-[#8A4938] transition-colors">
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments Column */}
          <div className="col-span-1 lg:col-span-3 space-y-2.5 sm:space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8A4938] block font-semibold">
              Departments
            </span>
            <ul className="space-y-2 text-xs font-mono text-stone-600">
              {sections.departments.map((dept) => (
                <li key={dept.text}>
                  <a href={dept.url} className="hover:text-[#8A4938] transition-colors">
                    {dept.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="col-span-2 lg:col-span-2 space-y-2.5 sm:space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8A4938] block font-semibold">
              Connect
            </span>
            <ul className="space-y-2 text-xs font-mono text-stone-600">
              {sections.connect.map((item) => (
                <li key={item.text}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#8A4938] transition-colors"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer, Copyright & QuantumX Credit */}
        <div className="mt-14 pt-8 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-500">
          <div>
            {copyright} · <span className="text-stone-700 font-semibold">{credit}</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="text-[#8A4938] hover:text-[#723c2d] transition-colors font-semibold"
            >
              Back to Top &uarr;
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
