  import React, { useState } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { Check, ExternalLink, ChevronDown } from 'lucide-react';

const PROG_IMAGES = [
  '/assets/images/prog-bsc.jpg',
  '/assets/images/prog-lateral.jpg',
  '/assets/images/lab-frontoffice.jpg',
  '/assets/images/prog-diploma.jpg'
];

const PROG_THEMES = [
  {
    bg: 'bg-red-50/70',
    border: 'border-[#DC2626]',
    text: 'text-[#DC2626]',
    btn: 'bg-[#DC2626] hover:bg-[#B91C1C]',
    badge: 'bg-red-100 text-[#DC2626]'
  },
  {
    bg: 'bg-amber-50/70',
    border: 'border-[#D97706]',
    text: 'text-[#D97706]',
    btn: 'bg-[#D97706] hover:bg-[#B45309]',
    badge: 'bg-amber-100 text-[#B45309]'
  },
  {
    bg: 'bg-sky-50/70',
    border: 'border-[#0284C7]',
    text: 'text-[#0284C7]',
    btn: 'bg-[#0284C7] hover:bg-[#0369A1]',
    badge: 'bg-sky-100 text-[#0284C7]'
  },
  {
    bg: 'bg-emerald-50/70',
    border: 'border-[#16A34A]',
    text: 'text-[#16A34A]',
    btn: 'bg-[#16A34A] hover:bg-[#15803D]',
    badge: 'bg-emerald-100 text-[#15803D]'
  }
];

export default function ProgrammeExplorer({ onOpenCounselling }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const programmes = CONTENT.programmes.items;

  return (
    <section id="programmes" className="py-14 sm:py-20 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* Compact Responsive Header */}
        <div className="max-w-3xl mb-8 sm:mb-12">
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.24em] sm:tracking-[0.3em] text-[#0284C7] uppercase block mb-2 font-bold leading-relaxed">
            {CONTENT.programmes.badge} · {CONTENT.programmes.department}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#111827] font-normal leading-tight">
            {CONTENT.programmes.headline}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-sans mt-2.5 sm:mt-3 leading-relaxed">
            Undergraduate degrees, lateral diploma upgrades, postgraduate leadership, and autonomous aviation diplomas accredited for global hospitality careers.
          </p>
        </div>

        {/* 4 Interactive Programme Rows */}
        <div className="space-y-3 sm:space-y-4">
          {programmes.map((prog, index) => {
            const isSelected = index === activeIdx;
            const theme = PROG_THEMES[index % PROG_THEMES.length];

            return (
              <div
                key={prog.number}
                className={`border rounded-sm transition-all duration-300 overflow-hidden ${
                  isSelected
                    ? `${theme.bg} ${theme.border} shadow-md`
                    : 'bg-white border-stone-200 hover:border-stone-300'
                }`}
              >
                {/* Main Row Header */}
                <button
                  type="button"
                  aria-expanded={isSelected}
                  onMouseEnter={() => setActiveIdx(index)}
                  onClick={() => setActiveIdx(isSelected ? -1 : index)}
                  className="w-full text-left p-3.5 sm:p-5 lg:p-6 flex items-start sm:items-center justify-between gap-3 sm:gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0284C7]"
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-5 min-w-0">
                    <span className={`font-mono text-xs sm:text-sm font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-sm shrink-0 mt-0.5 sm:mt-0 ${theme.badge}`}>
                      {prog.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-lg sm:text-xl lg:text-2xl text-[#111827] font-medium leading-snug">
                        {prog.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] sm:text-xs font-mono text-stone-600 mt-1">
                        <span>
                          Duration: <strong className="text-[#111827]">{prog.duration}</strong>
                        </span>
                        <span className="hidden sm:inline text-stone-300">|</span>
                        <span>
                          Eligibility: <strong className="text-[#111827]">{prog.eligibility}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 pt-0.5 sm:pt-0">
                    <a
                      href={prog.url}
                      className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-stone-700 hover:${theme.text} border border-stone-300 bg-white rounded-sm transition-colors font-semibold`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Explore Programme</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-stone-500 transition-transform duration-300 ${
                        isSelected ? 'rotate-180 text-[#111827]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {/* Mobile & Desktop Expanded Drawer */}
                {isSelected && (
                  <div className="px-3.5 sm:px-5 lg:px-6 pb-4 sm:pb-6 pt-3 border-t border-stone-200/80 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center animate-fadeIn">
                    {/* Mobile-first compact banner image (Top on mobile, Right on desktop) */}
                    <div className="lg:col-span-4 order-1 lg:order-2 relative aspect-[21/9] sm:aspect-[16/9] lg:aspect-auto lg:h-44 rounded-sm overflow-hidden border border-stone-200">
                      <img
                        src={PROG_IMAGES[index] || PROG_IMAGES[0]}
                        alt={prog.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-2.5 right-2.5 text-white font-mono text-[10px] truncate">
                        ASET Campus · Hospitality Labs
                      </div>
                    </div>

                    <div className="lg:col-span-8 order-2 lg:order-1 space-y-3">
                      <span className={`text-[10px] font-mono uppercase tracking-widest font-bold block ${theme.text}`}>
                        Verified Programme Facts
                      </span>
                      <div className="space-y-1.5">
                        {prog.facts.map((fact, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 text-xs sm:text-[13px] text-stone-700 leading-relaxed">
                            <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${theme.text}`} />
                            <span>{fact}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenCounselling(prog.title)}
                          className={`w-full sm:w-auto px-4 sm:px-5 py-2.5 min-h-[42px] text-white font-mono text-[11px] sm:text-xs uppercase tracking-wider font-bold rounded-sm transition-colors shadow-xs cursor-pointer text-center ${theme.btn}`}
                        >
                          Apply for {prog.title.split(' ').slice(0, 2).join(' ')}
                        </button>
                        <a
                          href={prog.url}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] bg-white border border-stone-300 text-stone-800 hover:text-[#8A4938] font-mono text-[11px] sm:text-xs uppercase tracking-wider rounded-sm transition-colors text-center"
                        >
                          <span>View Full Details</span>
                          <ExternalLink className="w-3.5 h-3.5 md:hidden" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
