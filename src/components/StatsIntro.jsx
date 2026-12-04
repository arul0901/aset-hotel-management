import React, { useState, useEffect, useRef } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StatsIntro() {
  const containerRef = useRef(null);
  const stat0Ref = useRef(null);
  const stat2Ref = useRef(null);
  const stat3Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          const target0 = CONTENT.stats[0].value;
          const target2 = CONTENT.stats[2].value;
          const target3 = CONTENT.stats[3].value;

          const obj = { v0: 0, v2: 0, v3: 0 };
          gsap.to(obj, {
            v0: target0,
            v2: target2,
            v3: target3,
            duration: 1.4,
            ease: 'power2.out',
            onUpdate: () => {
              if (stat0Ref.current) stat0Ref.current.textContent = `${Math.floor(obj.v0)}%`;
              if (stat2Ref.current) stat2Ref.current.textContent = String(Math.floor(obj.v2));
              if (stat3Ref.current) stat3Ref.current.textContent = String(Math.floor(obj.v3));
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="stats" ref={containerRef} className="py-12 sm:py-24 lg:py-32 bg-white relative z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Two-Column Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center mb-10 sm:mb-16 lg:mb-20">
          {/* Left Column: Heading & Narrative */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-6">
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] sm:tracking-[0.3em] text-[#DC2626] uppercase block font-bold">
              {CONTENT.intro.badge}
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#111827] font-normal leading-[1.12]">
              {CONTENT.intro.headline}
            </h2>

            <p className="text-sm sm:text-lg text-stone-700 font-sans font-light leading-relaxed">
              {CONTENT.intro.body}
            </p>
          </div>

          {/* Right Column: Large Photograph */}
          <div className="lg:col-span-5">
            <div className="relative rounded-sm overflow-hidden border border-stone-300 shadow-xl bg-white">
              <img
                src="/assets/images/intro-editorial.jpg"
                alt="Hospitality Practical Learning Atmosphere"
                decoding="async"
                loading="lazy"
                className="w-full h-[240px] sm:h-[380px] lg:h-[440px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3 sm:p-4 bg-white/95 backdrop-blur-md border border-stone-200 rounded-sm shadow-md">
                <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-[#8A4938] uppercase block font-semibold">
                  Department of Hotel Management &amp; Culinary Arts
                </span>
                <p className="text-[11px] sm:text-xs font-serif text-[#171D19] mt-0.5 font-medium">
                  Preparing Day One professionals through industry-integrated education.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Color-Coded Stats Matching ASET Logo Palette */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 py-4 sm:py-8">
          {/* Stat 0: 100% Placement Support (Crimson Red) */}
          <div className="p-3.5 sm:p-6 rounded-sm bg-red-50/70 border border-red-200 shadow-2xs hover:shadow-md transition-all hover:-translate-y-0.5">
            <div ref={stat0Ref} className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#DC2626] font-bold">
              0%
            </div>
            <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#111827] mt-1.5 sm:mt-2 font-bold">
              {CONTENT.stats[0].label}
            </div>
          </div>

          {/* Stat 1: ₹2.64 - 20 LPA (Royal Gold) */}
          <div className="p-3.5 sm:p-6 rounded-sm bg-amber-50/70 border border-amber-200 shadow-2xs hover:shadow-md transition-all hover:-translate-y-0.5">
            <div className="text-2xl sm:text-4xl lg:text-5xl font-serif text-[#D97706] font-bold leading-tight">
              {CONTENT.stats[1].value}
            </div>
            <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#111827] mt-1.5 sm:mt-2 font-bold">
              {CONTENT.stats[1].label}
            </div>
            <div className="text-[10px] sm:text-[11px] font-sans text-stone-600 mt-1 italic leading-tight">
              ({CONTENT.stats[1].qualifier})
            </div>
          </div>

          {/* Stat 2: 6 Practical training labs (Ocean Blue) */}
          <div className="p-3.5 sm:p-6 rounded-sm bg-sky-50/70 border border-sky-200 shadow-2xs hover:shadow-md transition-all hover:-translate-y-0.5">
            <div ref={stat2Ref} className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#0284C7] font-bold">
              0
            </div>
            <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#111827] mt-1.5 sm:mt-2 font-bold">
              {CONTENT.stats[2].label}
            </div>
          </div>

          {/* Stat 3: 4 Hospitality programmes (Emerald Green) */}
          <div className="p-3.5 sm:p-6 rounded-sm bg-emerald-50/70 border border-emerald-200 shadow-2xs hover:shadow-md transition-all hover:-translate-y-0.5">
            <div ref={stat3Ref} className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#16A34A] font-bold">
              0
            </div>
            <div className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#111827] mt-1.5 sm:mt-2 font-bold">
              {CONTENT.stats[3].label}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
