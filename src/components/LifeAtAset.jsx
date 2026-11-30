import React from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { ArrowUpRight } from 'lucide-react';

export default function LifeAtAset() {
  const { badge, headline, note, links } = CONTENT.lifeAtAset;

  return (
    <section className="py-20 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 bg-[#FAF8F5] border border-stone-300 rounded-sm shadow-xs flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono tracking-[0.3em] text-[#8A4938] uppercase block font-semibold">
              {badge}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#171D19] font-normal">
              {headline}
            </h2>
            <p className="text-sm text-stone-600 font-sans leading-relaxed">
              {note} Explore real student experiences, live banquet functions, industry property tours, and departmental photo galleries directly through official ASET channels.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            {links.map((link) => (
              <a
                key={link.text}
                href={link.url}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white border border-stone-300 hover:border-[#8A4938] text-stone-800 hover:text-[#8A4938] font-mono text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors shadow-2xs"
              >
                <span>{link.text}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
