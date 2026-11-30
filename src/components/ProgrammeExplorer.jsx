import React, { useState } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { Check, ExternalLink } from 'lucide-react';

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
    <section id="programmes" className="py-24 sm:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono tracking-[0.3em] text-[#0284C7] uppercase block mb-3 font-bold">
            {CONTENT.programmes.badge} · {CONTENT.programmes.department}
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#111827] font-normal leading-tight">
            {CONTENT.programmes.headline}
          </h2>
          <p className="text-sm sm:text-base text-stone-600 font-sans mt-4">
            Undergraduate degrees, lateral diploma upgrades, postgraduate leadership, and autonomous aviation diplomas accredited for global hospitality careers.
          </p>
        </div>

        {/* 4 Large Interactive Rows */}
        <div className="space-y-4 mb-10">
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
                {/* Main Row Bar */}
                <div
                  onMouseEnter={() => setActiveIdx(index)}
                  onFocus={() => setActiveIdx(index)}
                  onClick={() => setActiveIdx(index)}
                  className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className={`font-mono text-sm sm:text-base font-bold px-2.5 py-1 rounded-sm ${theme.badge}`}>
                      {prog.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#111827] font-medium leading-snug">
                        {prog.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-stone-600 mt-1">
                        <span>Duration: <strong className="text-[#111827]">{prog.duration}</strong></span>
                        <span>·</span>
                        <span>Eligibility: <strong className="text-[#111827]">{prog.eligibility}</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href={prog.url}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-stone-700 hover:${theme.text} border border-stone-300 bg-white rounded-sm transition-colors font-semibold`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>Explore Programme</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Mobile & Desktop Expanded Drawer */}
                {isSelected && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-stone-200/80 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-fadeIn">
                    <div className="lg:col-span-8 space-y-3">
                      <span className={`text-[10px] font-mono uppercase tracking-widest font-bold block ${theme.text}`}>
                        Verified Programme Facts:
                      </span>
                      <div className="space-y-1.5">
                        {prog.facts.map((fact, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 text-xs text-stone-700">
                            <Check className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${theme.text}`} />
                            <span>{fact}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <button
                          onClick={() => onOpenCounselling(prog.title)}
                          className={`px-5 py-2.5 text-white font-mono text-xs uppercase tracking-wider font-bold rounded-sm transition-colors shadow-xs ${theme.btn}`}
                        >
                          Apply for {prog.title.split(' ')[0]} {prog.title.split(' ')[1]}
                        </button>
                        <a
                          href={prog.url}
                          className="px-4 py-2.5 bg-white border border-stone-300 text-stone-800 hover:text-[#8A4938] font-mono text-xs uppercase tracking-wider rounded-sm transition-colors"
                        >
                          View Full Details Page
                        </a>
                      </div>
                    </div>

                    <div className="lg:col-span-4 relative h-36 sm:h-44 rounded-sm overflow-hidden border border-stone-200">
                      <img
                        src={PROG_IMAGES[index] || PROG_IMAGES[0]}
                        alt={prog.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-2 right-2 text-white font-mono text-[10px] truncate">
                        ASET Campus · Hospitality Labs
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
