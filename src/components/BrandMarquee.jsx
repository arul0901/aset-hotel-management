import React from 'react';
import { CONTENT } from '../data/hotelManagement.content';

export default function BrandMarquee() {
  const { heading, subheading, footnote, brands } = CONTENT.brandStrip;

  return (
    <section id="brand-marquee" className="relative z-30 py-8 sm:py-14 bg-[#FAF8F5] border-y border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 sm:mb-8 text-center">
        <p className="text-[10px] sm:text-[11px] font-mono tracking-[0.24em] sm:tracking-[0.3em] text-[#DC2626] uppercase mb-1 font-bold">
          {subheading}
        </p>
        <h2 className="font-serif text-xl sm:text-3xl text-[#111827] tracking-tight">
          {heading}
        </h2>
      </div>

      {/* Infinite Horizontal Marquee */}
      <div className="relative w-full overflow-hidden mask-linear-gradient">
        <div className="flex w-max animate-marquee will-change-transform space-x-4 sm:space-x-10 items-center">
          {/* Repeat list for smooth loop */}
          {[...brands, ...brands].map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex items-center justify-center group px-4 py-3 sm:px-6 sm:py-4 rounded-sm bg-white border border-stone-200 shadow-2xs hover:border-[#8A4938] transition-colors duration-200 min-w-[125px] sm:min-w-[175px]"
            >
              <img
                src={brand.file}
                alt={brand.name}
                decoding="async"
                className="h-8 sm:h-11 w-auto object-contain grayscale contrast-125 group-hover:grayscale-0 transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Required Footnote */}
      <div className="max-w-3xl mx-auto px-4 text-center mt-4 sm:mt-6">
        <p className="text-[10px] sm:text-[11px] font-mono text-stone-500 italic">
          {footnote}
        </p>
      </div>
    </section>
  );
}
