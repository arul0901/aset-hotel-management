import React, { useState, useEffect, useRef } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { useTilt3D } from '../hooks/useTilt3D';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function WhyList({ onOpenCounselling }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const sectionRef = useRef(null);
  const imageStageRef = useRef(null);
  const captionRef = useRef(null);
  const triggerRef = useRef(null);

  const pillars = CONTENT.whyAset.eightPillars || CONTENT.whyAset.items.slice(0, 8);
  const currentPillar = pillars[activeIndex] || pillars[0];

  // 3D tilt for the right-hand showcase card
  const { elementRef: card3DRef, glareRef } = useTilt3D({
    maxTilt: 6,
    perspective: 1200,
    scale: 1.01,
    glare: true
  });

  // Handle selection (Hover or Click)
  const handleSelect = (index, shouldSyncScroll = false) => {
    if (index === activeIndex) return;
    activeIndexRef.current = index;
    setActiveIndex(index);

    // Text slide up animation in image overlay
    if (captionRef.current) {
      gsap.fromTo(
        captionRef.current.children,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: 'power2.out' }
      );
    }

    // If clicked/tapped, sync ScrollTrigger scroll position so scroll continues seamlessly
    if (shouldSyncScroll && triggerRef.current) {
      const tr = triggerRef.current;
      const targetScroll = tr.start + (index / (pillars.length - 1)) * (tr.end - tr.start);
      if (window.__lenis) {
        window.__lenis.scrollTo(targetScroll);
      } else {
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    }
  };

  // GSAP ScrollTrigger:
  // Compact pin distance (+=1200) for snappy, natural scrolling across the 8 points
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=1200',
        pin: true,
        anticipatePin: 1,
        scrub: 0.25,
        onUpdate: (self) => {
          const progress = self.progress;
          const step = Math.min(
            Math.floor(progress * pillars.length),
            pillars.length - 1
          );
          if (activeIndexRef.current !== step) {
            activeIndexRef.current = step;
            setActiveIndex(step);
          }
        }
      });

      triggerRef.current = trigger;

      return () => {
        trigger.kill();
      };
    });

    return () => mm.revert();
  }, [pillars.length]);

  const progressPercent = Math.round(((activeIndex + 1) / pillars.length) * 100);

  return (
    <section
      id="why-aset"
      ref={sectionRef}
      className="lg:h-screen py-12 sm:py-16 lg:pt-24 lg:pb-6 bg-[#FAF8F5] border-t border-stone-200 relative overflow-hidden perspective-1200 flex flex-col justify-between"
      aria-label="Why Hotel Management from ASET"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-between">
        
        {/* Compact Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-4 sm:mb-6 gap-2 sm:gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-[#DC2626] uppercase mb-1 font-bold">
              <Sparkles className="w-3 h-3 text-[#D97706]" />
              <span>{CONTENT.whyAset.badge}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#111827] font-normal leading-tight">
              {CONTENT.whyAset.headline}
            </h2>
          </div>
          
          {/* Synchronized Step Progress Badge */}
          <div className="flex items-center gap-2.5 text-[10px] sm:text-[11px] font-mono text-stone-600 self-start sm:self-auto">
            <span className="hidden sm:inline">Synchronized:</span>
            <span className="px-2.5 py-0.5 bg-gradient-to-r from-red-50 to-amber-50 rounded-full font-bold text-[#DC2626] tracking-wider border border-red-200 text-[10px] sm:text-[11px]">
              Pillar 0{activeIndex + 1} of 08 · {progressPercent}%
            </span>
          </div>
        </div>

        {/* Adjacent Side-by-Side Layout on Mobile, Tablet & Desktop */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-4 lg:gap-8 items-stretch my-auto flex-1 lg:max-h-[415px]">
          
          {/* ========================================================= */}
          {/* LEFT: 8 Points List                                       */}
          {/* ========================================================= */}
          <div
            className="col-span-7 flex flex-col justify-between h-full space-y-1 sm:space-y-1.5 lg:space-y-0 relative"
            role="listbox"
            aria-label="Why Hotel Management from ASET 8 Pillars"
          >
            {pillars.map((item, index) => {
              const isActive = index === activeIndex;
              const pillarAccents = [
                { border: 'border-[#DC2626]', bar: 'bg-[#DC2626]', text: 'text-[#DC2626]', bg: 'bg-red-50/50' },
                { border: 'border-[#D97706]', bar: 'bg-[#D97706]', text: 'text-[#D97706]', bg: 'bg-amber-50/50' },
                { border: 'border-[#0284C7]', bar: 'bg-[#0284C7]', text: 'text-[#0284C7]', bg: 'bg-sky-50/50' },
                { border: 'border-[#16A34A]', bar: 'bg-[#16A34A]', text: 'text-[#16A34A]', bg: 'bg-emerald-50/50' }
              ];
              const accent = pillarAccents[index % pillarAccents.length];

              return (
                <button
                  key={item.number}
                  id={`why-pillar-${index}`}
                  role="option"
                  aria-selected={isActive}
                  tabIndex={0}
                  onMouseEnter={() => handleSelect(index, false)}
                  onFocus={() => handleSelect(index, false)}
                  onClick={() => handleSelect(index, true)}
                  className={`group w-full text-left px-2 sm:px-3.5 lg:px-4 py-1.5 sm:py-2 rounded-sm transition-all duration-200 border flex items-center justify-between cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#DC2626] relative overflow-hidden ${
                    isActive
                      ? `${accent.bg} ${accent.border} shadow-3d-card sm:translate-x-1`
                      : 'bg-white/80 border-stone-200/90 hover:border-stone-400 hover:bg-white'
                  }`}
                >
                  {/* Left Accent Bar for Active State */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1 sm:w-1.5 ${accent.bar} transition-all duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-start sm:items-center gap-1.5 sm:gap-3 lg:gap-3.5 pr-1 sm:pr-2">
                    {/* Number */}
                    <span
                      className={`font-mono text-[10px] sm:text-xs font-bold tracking-wider transition-colors duration-200 shrink-0 mt-0.5 sm:mt-0 ${
                        isActive ? accent.text : 'text-stone-400'
                      }`}
                    >
                      {item.number}
                    </span>

                    {/* Title & Micro-detail */}
                    <div>
                      <h3
                        className={`font-serif text-[11px] sm:text-xs md:text-sm lg:text-[15px] leading-snug transition-colors duration-200 ${
                          isActive ? 'text-[#171D19] font-medium' : 'text-stone-700 font-normal'
                        }`}
                      >
                        {item.title}
                      </h3>
                      {isActive && item.detail && (
                        <p className="hidden md:block text-[10px] sm:text-[11px] text-stone-500 font-sans mt-0.5 line-clamp-1">
                          {item.detail}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Indicator Arrow / Active Chevron */}
                  <div className="hidden sm:block shrink-0 pl-1">
                    <ChevronRight
                      className={`w-3.5 h-3.5 transition-all duration-200 ${
                        isActive 
                          ? 'text-[#8A4938] translate-x-0.5 opacity-100' 
                          : 'text-stone-300 opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* ========================================================= */}
          {/* RIGHT: Adjacent Photographic 3D Showcase Card             */}
          {/* ========================================================= */}
          <div className="col-span-5 flex flex-col justify-between">
            <div
              ref={card3DRef}
              className="relative w-full h-full min-h-[260px] sm:min-h-[340px] lg:h-[415px] rounded-lg sm:rounded-xl overflow-hidden border border-stone-300/80 bg-stone-900 shadow-3d-floating preserve-3d transition-shadow duration-300 group flex flex-col justify-end"
            >
              {/* Dynamic 3D Sheen Glare */}
              <div ref={glareRef} className="sheen-overlay absolute -inset-full opacity-0 pointer-events-none z-30" />

              {/* Stacked Images for Butter-Smooth Crossfade */}
              <div ref={imageStageRef} className="absolute inset-0 z-0">
                {pillars.map((item, idx) => (
                  <div
                    key={item.number}
                    className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                      idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transform scale-100 group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                    />
                  </div>
                ))}
              </div>

              {/* Dark Gradient Vignette for Text Contrast */}
              <div 
                className="absolute inset-0 z-20 bg-gradient-to-t from-black/95 via-black/45 to-transparent pointer-events-none" 
                aria-hidden="true" 
              />

              {/* Top Step Pill Badge + Live Synchronized Progress Line */}
              <div className="absolute top-2 left-2 right-2 sm:top-3 sm:left-3 sm:right-3 z-30 flex items-center justify-between gap-1">
                <span className="px-2 py-0.5 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-[9px] sm:text-[10px] font-mono text-white tracking-widest uppercase">
                  {currentPillar.number} / 08
                </span>

                {/* Micro Progress Bar */}
                <div className="hidden sm:block w-16 md:w-20 h-1 bg-white/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#B99A6B] transition-all duration-300 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Bottom Caption Overlay */}
              <div
                ref={captionRef}
                className="relative z-30 p-2.5 sm:p-4 lg:p-6 flex flex-col items-start gap-1 sm:gap-1.5 text-white"
              >
                <span className="hidden sm:block text-[9px] font-mono uppercase tracking-[0.25em] text-[#B99A6B] font-semibold">
                  ASET HOSPITALITY PILLAR {currentPillar.number}
                </span>

                <h4 className="font-serif text-xs sm:text-base lg:text-xl font-light leading-snug line-clamp-2 sm:line-clamp-none">
                  {currentPillar.title}
                </h4>

                {currentPillar.detail && (
                  <p className="hidden sm:block text-[11px] sm:text-xs text-stone-300 font-sans leading-relaxed line-clamp-2">
                    {currentPillar.detail}
                  </p>
                )}

                <div className="pt-0.5 sm:pt-1">
                  <button
                    onClick={() => onOpenCounselling && onOpenCounselling(currentPillar.title)}
                    className="inline-flex items-center gap-1 sm:gap-1.5 text-[9px] sm:text-[11px] font-mono uppercase tracking-wider sm:tracking-widest text-[#FAF8F5] hover:text-[#B99A6B] transition-colors group/cta"
                  >
                    <span>Admissions</span>
                    <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 transform group-hover/cta:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Mandatory Verified Footnote at bottom */}
        <div className="pt-2.5 sm:pt-2 text-[9px] sm:text-[10px] font-mono text-stone-500 italic">
          <span>{CONTENT.whyAset.footnote}</span>
        </div>

      </div>
    </section>
  );
}
