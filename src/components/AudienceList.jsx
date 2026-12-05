import React, { useState } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { Check, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

export default function AudienceList() {
  const { headline, clusters } = CONTENT.whoIsThisFor;
  const [activeStatement, setActiveStatement] = useState(null);
  const [darkCardFocus, setDarkCardFocus] = useState(1);

  const clusterOne = clusters[0];
  const darkClusters = [clusters[1], clusters[2]];
  const focusedCluster = clusters[darkCardFocus];

  return (
    <section className="py-10 sm:py-10 bg-[#F7F4EE] text-[#171714] border-t border-[#E5DCD0] relative overflow-hidden">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-5 gap-2 sm:gap-4">
          <div>
            <h2 className="font-serif text-[1.75rem] sm:text-3xl lg:text-[2.1rem] text-[#171714] font-semibold leading-tight">
              Who Is This <span className="text-aset-gradient">{headline.replace('Who Is This ', '')}</span>
            </h2>
          </div>
          <p className="text-xs text-[#171714]/75 font-sans max-w-xs leading-relaxed">
            Turn your passion for culinary craft, global travel, and luxury hospitality into an
            international career.
          </p>
        </div>

        {/* Staggered Two-Row Capsule Architecture */}
        <div className="space-y-4">
          {/* =====================================================
              ROW 1: Left Capsule Block (Terracotta) + Right CTA
          ===================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-5 items-center">
            {/* Left Rounded Block (~75% / 9 cols) */}
            <div className="md:col-span-9 lg:col-span-9 bg-[#8A4938] text-[#F7F4EE] rounded-[22px] sm:rounded-[24px] overflow-hidden md:p-4 lg:p-5 shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-12 md:gap-4 lg:gap-5 items-center">
                {/* Photo: Bleed-top with gradient blend on Mobile, Framed on Tablet/Desktop */}
                <div className="md:col-span-5">
                  <div className="relative aspect-[16/9] md:aspect-[4/3] md:max-h-[168px] w-full overflow-hidden md:rounded-xl bg-[#171714]/20">
                    <img
                      src="/assets/images/indian-chef-curry.jpg"
                      alt="Culinary arts student crafting authentic regional cuisine in training kitchen"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="md:hidden absolute inset-0 bg-gradient-to-t from-[#8A4938] via-[#8A4938]/20 to-transparent"
                    />
                    <span className="md:hidden absolute bottom-2.5 left-4 px-2.5 py-0.5 rounded-full bg-[#171714]/55 backdrop-blur-sm text-[9px] font-mono tracking-[0.22em] uppercase text-[#F7F4EE]">
                      01 / 03 · Culinary Craft
                    </span>
                  </div>
                </div>

                {/* Right Text & Cluster 01 Items */}
                <div className="md:col-span-7 p-4 pt-1.5 md:p-0 space-y-2.5 text-left">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl sm:text-xl text-[#F7F4EE] font-normal leading-tight">
                      {clusterOne.name}
                    </h3>
                    <span className="hidden md:inline text-[10px] font-mono tracking-[0.2em] uppercase text-[#E5DCD0] shrink-0">
                      01 / 03
                    </span>
                  </div>

                  {/* Mobile: Clean hairline list (no heavy box-in-box); Desktop: subtle interactive rows */}
                  <ul className="divide-y divide-white/15 md:divide-y-0 md:space-y-1">
                    {clusterOne.items.map((statement) => {
                      const isSelected = activeStatement === statement;
                      return (
                        <li key={statement}>
                          <button
                            type="button"
                            onClick={() => setActiveStatement(isSelected ? null : statement)}
                            className={`w-full text-left py-2.5 md:px-2.5 md:py-1.5 min-h-[36px] md:rounded-lg md:border transition-all duration-200 flex items-center gap-2.5 cursor-pointer ${
                              isSelected
                                ? 'px-2.5 rounded-lg bg-[#F7F4EE] text-[#171714] md:border-[#F7F4EE]'
                                : 'text-[#F7F4EE] md:bg-white/10 md:border-white/15 md:hover:bg-white/15'
                            }`}
                          >
                            <Check
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isSelected ? 'text-[#8A4938]' : 'text-[#E5DCD0]'
                              }`}
                            />
                            <span className="font-serif text-[15px] md:text-sm leading-snug">
                              {statement}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Outside Callout */}
            <div className="md:col-span-3 lg:col-span-3 flex flex-row lg:flex-col items-center justify-between lg:justify-center text-left lg:text-center px-1 lg:px-2 gap-3 lg:space-y-2">
              <p className="font-sans text-[11px] font-medium text-[#171714]/80 leading-snug max-w-[205px]">
                Explore degree &amp; diploma programmes for aspiring chefs.
              </p>
              <div className="hidden lg:block w-10 h-px bg-[#171714]/25" aria-hidden="true" />
              <a
                href="#programmes"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full border border-[#171714]/40 hover:border-[#8A4938] hover:bg-[#8A4938] hover:text-[#F7F4EE] text-[#171714] font-mono text-[10px] uppercase tracking-[0.15em] transition-colors shrink-0"
              >
                <span>Programmes</span>
                <ArrowUpRight className="w-3 h-3 lg:hidden" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* =====================================================
              ROW 2: Left CTA + Right Capsule Block (Deep Charcoal)
          ===================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-5 items-center">
            {/* Left Outside Callout */}
            <div className="md:col-span-3 lg:col-span-3 order-2 lg:order-1 flex flex-row lg:flex-col items-center justify-between lg:justify-center text-left lg:text-center px-1 lg:px-2 gap-3 lg:space-y-2">
              <p className="font-sans text-[11px] font-medium text-[#171714]/80 leading-snug max-w-[205px]">
                See where global hospitality, resorts, and travel take you.
              </p>
              <div className="hidden lg:block w-10 h-px bg-[#171714]/25" aria-hidden="true" />
              <a
                href="#careers"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full border border-[#171714]/40 hover:border-[#171714] hover:bg-[#171714] hover:text-[#F7F4EE] text-[#171714] font-mono text-[10px] uppercase tracking-[0.15em] transition-colors shrink-0"
              >
                <span>Careers</span>
                <ArrowUpRight className="w-3 h-3 lg:hidden" aria-hidden="true" />
              </a>
            </div>

            {/* Right Rounded Block (~75% / 9 cols) */}
            <div className="md:col-span-9 lg:col-span-9 order-1 lg:order-2 bg-[#171714] text-[#F7F4EE] rounded-[22px] sm:rounded-[24px] overflow-hidden md:p-4 lg:p-5 shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-12 md:gap-4 lg:gap-5 items-center">
                {/* Text, Cluster Items & Interactive Switcher */}
                <div className="md:col-span-7 p-4 pt-1.5 md:p-0 space-y-2.5 text-left order-2 md:order-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl sm:text-xl text-[#F7F4EE] font-normal leading-tight">
                      {focusedCluster.name}
                    </h3>
                    <span className="hidden md:inline text-[10px] font-mono tracking-[0.2em] uppercase text-[#C5A572] shrink-0">
                      0{darkCardFocus + 1} / 03
                    </span>
                  </div>

                  {/* Focused Cluster Items */}
                  <ul className="divide-y divide-white/15 md:divide-y-0 md:space-y-1">
                    {focusedCluster.items.map((statement) => {
                      const isSelected = activeStatement === statement;
                      return (
                        <li key={statement}>
                          <button
                            type="button"
                            onClick={() => setActiveStatement(isSelected ? null : statement)}
                            className={`w-full text-left py-2.5 md:px-2.5 md:py-1.5 min-h-[36px] md:rounded-lg md:border transition-all duration-200 flex items-center gap-2.5 cursor-pointer ${
                              isSelected
                                ? 'px-2.5 rounded-lg bg-[#C5A572] text-[#171714] md:border-[#C5A572]'
                                : 'text-[#F7F4EE] md:bg-white/[0.06] md:border-white/15 md:hover:bg-white/10'
                            }`}
                          >
                            <Check
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isSelected ? 'text-[#171714]' : 'text-[#C5A572]'
                              }`}
                            />
                            <span className="font-serif text-[15px] md:text-sm leading-snug">
                              {statement}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Compact Touch-Friendly Pill Switcher */}
                  <div className="pt-1 flex flex-wrap items-center gap-1.5 sm:gap-2">
                    {darkClusters.map((cluster, idx) => {
                      const clusterIndex = idx + 1;
                      const isCurrent = darkCardFocus === clusterIndex;
                      return (
                        <React.Fragment key={cluster.name}>
                          {idx === 1 && (
                            <span className="inline-flex items-center gap-0.5 text-[9px] font-mono uppercase tracking-wider text-[#E5DCD0]/70">
                              <ChevronLeft className="w-3 h-3" aria-hidden="true" />
                              <span className="hidden sm:inline">Look for</span>
                              <ChevronRight className="w-3 h-3" aria-hidden="true" />
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => setDarkCardFocus(clusterIndex)}
                            className={`px-3 py-1 min-h-[32px] rounded-full text-[10px] font-mono tracking-wide border transition-colors cursor-pointer ${
                              isCurrent
                                ? 'bg-[#F7F4EE] text-[#171714] border-[#F7F4EE] font-semibold'
                                : 'bg-transparent text-[#F7F4EE]/80 border-white/25 hover:border-[#C5A572] hover:text-[#C5A572]'
                            }`}
                          >
                            {cluster.name}
                          </button>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>

                {/* Photo: Bleed-top with gradient blend on Mobile, Framed on Tablet/Desktop */}
                <div className="md:col-span-5 order-1 md:order-2">
                  <div className="relative aspect-[16/9] md:aspect-[4/3] md:max-h-[168px] w-full overflow-hidden md:rounded-xl bg-white/10">
                    <img
                      src={
                        darkCardFocus === 1
                          ? '/assets/images/career-cruise.jpg'
                          : '/assets/images/indian-palace-hotel.jpg'
                      }
                      alt={
                        darkCardFocus === 1
                          ? 'International cruise and global travel hospitality career'
                          : 'Luxury Indian palace hotel and resort destination'
                      }
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center transition-opacity duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="md:hidden absolute inset-0 bg-gradient-to-t from-[#171714] via-[#171714]/20 to-transparent"
                    />
                    <span className="md:hidden absolute bottom-2.5 left-4 px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-sm border border-white/15 text-[9px] font-mono tracking-[0.22em] uppercase text-[#C5A572]">
                      0{darkCardFocus + 1} / 03 · {darkCardFocus === 1 ? 'Global Travel' : 'Luxury Stays'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
