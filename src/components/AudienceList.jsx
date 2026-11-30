import React, { useState } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { ArrowDown, Check } from 'lucide-react';

export default function AudienceList() {
  const { badge, headline, clusters } = CONTENT.whoIsThisFor;
  const [activeStatement, setActiveStatement] = useState(null);

  return (
    <section className="py-24 sm:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono tracking-[0.3em] text-[#8A4938] uppercase block mb-3 font-semibold">
            {badge}
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#171D19] font-normal leading-tight">
            {headline}
          </h2>
          <p className="text-sm sm:text-base text-stone-600 font-sans mt-4">
            If you connect with any of the following passions, our degree and diploma courses in hotel management are designed to turn your ambition into a worldwide career.
          </p>
        </div>

        {/* 3 Editorial Clusters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {clusters.map((cluster, cIdx) => (
            <div
              key={cIdx}
              className="p-6 sm:p-8 bg-[#FAF8F5] border border-stone-200 rounded-sm flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#8A4938] font-semibold block mb-4">
                  0{cIdx + 1} · {cluster.name}
                </span>

                <div className="space-y-4">
                  {cluster.items.map((statement, sIdx) => {
                    const isSelected = activeStatement === statement;

                    return (
                      <div
                        key={sIdx}
                        onClick={() => setActiveStatement(isSelected ? null : statement)}
                        className={`p-4 rounded-sm border cursor-pointer transition-all duration-300 ${
                          isSelected
                            ? 'bg-white border-[#8A4938] shadow-sm translate-x-1'
                            : 'bg-white/80 border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <Check
                            className={`w-4 h-4 mt-1 shrink-0 ${
                              isSelected ? 'text-[#8A4938]' : 'text-stone-300'
                            }`}
                          />
                          <p className="font-serif text-lg sm:text-xl text-[#171D19] leading-snug">
                            {statement}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200 text-[11px] font-mono text-stone-500">
                ASET Hospitality Profile Marker
              </div>
            </div>
          ))}
        </div>

        {/* Link CTA to #programmes */}
        <div className="text-center pt-2">
          <a
            href="#programmes"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#8A4938] hover:text-[#723c2d] font-semibold"
          >
            <span>See Programmes</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
