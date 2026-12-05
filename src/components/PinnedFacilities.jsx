import React, { useState, useEffect, useRef } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useTilt3D } from '../hooks/useTilt3D';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FACILITY_IMAGES = {
  '01': '/assets/hotel-management/hm-13.webp',
  '02': '/assets/hotel-management/hm-14.webp',
  '03': '/assets/hotel-management/hm-15.webp',
  '04': '/assets/hotel-management/hm-16.webp',
  '05': '/assets/hotel-management/hm-17.webp',
  '06': '/assets/hotel-management/hm-18.webp'
};

const FACILITY_FOCUS = {
  '01': ['Chettinad & Mughlai', 'Tandoor techniques', 'Continental cuisine'],
  '02': ['Indian mithai', 'Artisan breads', 'French patisserie'],
  '03': ['Silver thali service', 'Tableside service', 'Mock bar mixology'],
  '04': ['Guest reception', 'Opera PMS', 'Concierge service'],
  '05': ['Suite styling', 'Room management', 'Hotel hygiene'],
  '06': ['Food safety', 'Hotel ERP', 'Restaurant POS']
};

export default function PinnedFacilities() {
  const [activeScene, setActiveScene] = useState(0);
  const activeSceneRef = useRef(0);
  const containerRef = useRef(null);
  const detailsRef = useRef(null);
  const triggerRef = useRef(null);

  const facilities = CONTENT.practical.facilities; // 01 to 06
  const current = facilities[activeScene] || facilities[0];
  const nextFacility = facilities[(activeScene + 1) % facilities.length];

  // 3D Tilt hook for the practical stage card
  const { elementRef: tiltStageRef, glareRef } = useTilt3D({
    maxTilt: 5,
    perspective: 1200,
    scale: 1.01,
    glare: true
  });

  // Preload all 6 images for instant, 60fps crossfading
  useEffect(() => {
    Object.values(FACILITY_IMAGES).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Jump to specific scene & sync scroll position
  const goToScene = (newIdx) => {
    const targetIdx = Math.max(0, Math.min(newIdx, facilities.length - 1));
    activeSceneRef.current = targetIdx;
    setActiveScene(targetIdx);

    // Text slide animation
    if (detailsRef.current) {
      gsap.fromTo(
        detailsRef.current.children,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.03, ease: 'power2.out' }
      );
    }

    // Sync window scroll with the ScrollTrigger pinned range
    if (triggerRef.current) {
      const tr = triggerRef.current;
      const targetScroll = tr.start + (targetIdx / (facilities.length - 1)) * (tr.end - tr.start);
      if (window.__lenis) {
        window.__lenis.scrollTo(targetScroll);
      } else {
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
      }
    }
  };

  const handleNext = () => {
    goToScene((activeScene + 1) % facilities.length);
  };

  const handlePrev = () => {
    goToScene((activeScene - 1 + facilities.length) % facilities.length);
  };

  // GSAP ScrollTrigger:
  // Pins the section and advances through the 6 facilities without cutting off any elements
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: '+=1400',
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.25,
        onUpdate: (self) => {
          const progress = self.progress;
          const step = Math.min(
            Math.floor(progress * facilities.length),
            facilities.length - 1
          );
          if (activeSceneRef.current !== step) {
            activeSceneRef.current = step;
            setActiveScene(step);
          }
        }
      });

      triggerRef.current = trigger;

      return () => {
        trigger.kill();
      };
    });

    return () => mm.revert();
  }, [facilities.length]);

  const progressPercent = Math.round(((activeScene + 1) / facilities.length) * 100);

  return (
    <section
      id="practical-learning"
      ref={containerRef}
      className="py-8 sm:py-10 lg:py-0 lg:h-screen lg:pt-20 lg:pb-5 bg-[#FAF8F5] border-t border-stone-200 relative overflow-hidden perspective-1200 flex flex-col"
      aria-label="ASET Training Suite & Practical Labs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col gap-4 lg:min-h-0">
        
        {/* Compact Header (Always fully visible below fixed navbar) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#171D19] font-semibold leading-tight">
              {CONTENT.practical.subheading.split('.')[0]}.{' '}
              <span className="text-aset-gradient">
                {CONTENT.practical.subheading.split('.')[1] || 'COUNTLESS POSSIBILITIES.'}
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Prev / Next Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={handlePrev}
                className="p-1.5 rounded-sm border border-stone-300 bg-white text-stone-800 hover:border-[#8A4938] hover:text-[#8A4938] transition-all shadow-2xs active:scale-95"
                aria-label="Previous facility scene"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleNext}
                className="p-1.5 rounded-sm border border-stone-300 bg-white text-stone-800 hover:border-[#8A4938] hover:text-[#8A4938] transition-all shadow-2xs active:scale-95"
                aria-label="Next facility scene"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 3D Perspective Stage Showcase Card (Centrally sized, never cut off) */}
        <div
          ref={tiltStageRef}
          className="stage-3d-card relative rounded-xl overflow-hidden border border-stone-300 bg-white shadow-3d-floating preserve-3d lg:flex-1 lg:min-h-0 flex flex-col justify-center"
        >
          {/* 3D Glare sheen */}
          <div ref={glareRef} className="sheen-overlay absolute -inset-full opacity-0 pointer-events-none z-30" />

          <div className="grid grid-cols-1 md:grid-cols-12 h-full min-h-[306px] sm:min-h-[360px] lg:min-h-[396px] preserve-3d">
            
            {/* LEFT: Stacked Images with 60fps Smooth Crossfade */}
            <div className="md:col-span-7 relative overflow-hidden bg-stone-900 preserve-3d min-h-[200px] sm:min-h-[280px] lg:min-h-full">
              {facilities.map((fac, idx) => (
                <div
                  key={fac.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    idx === activeScene ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  <img
                    src={FACILITY_IMAGES[fac.id] || FACILITY_IMAGES['01']}
                    alt={fac.name}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-105"
                  />
                </div>
              ))}

              {/* Gradient Vignette for Badge Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none z-20" />
            </div>

            {/* RIGHT: Content Details with Live Animated Text */}
            <div className="md:col-span-5 p-4 sm:p-6 lg:p-7 flex flex-col justify-between gap-3 bg-white preserve-3d">
              <div ref={detailsRef} className="space-y-2 sm:space-y-2.5">
                <p className="text-[10px] font-mono font-semibold tracking-[0.2em] uppercase text-[#8A4938]">
                  Practical learning / {current.id}
                </p>
                <h3 className="font-serif text-lg sm:text-2xl lg:text-3xl text-[#171D19] font-semibold leading-snug">
                  {current.name}
                </h3>
                
                <p className="text-xs sm:text-sm text-stone-600 font-sans leading-relaxed font-light line-clamp-3">
                  {current.desc}
                </p>

                <div className="pt-2 sm:pt-2.5 border-t border-stone-200/80 space-y-1.5 text-xs font-mono text-stone-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8A4938] shrink-0" />
                    <span className="text-[11px] sm:text-xs">Commercial culinary &amp; hotel simulation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8A4938] shrink-0" />
                    <span className="text-[11px] sm:text-xs">Hands-on practical training every week</span>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block rounded-xl border border-[#e8ded4] bg-[#FAF8F5] p-4">
                <p className="mb-3 text-[10px] font-mono font-semibold tracking-[0.16em] uppercase text-[#8A4938]">
                  What you explore
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {FACILITY_FOCUS[current.id].map((focus, idx) => (
                    <div key={focus} className="min-w-0 border-l-2 border-[#B99A6B] pl-2">
                      <span className="block text-[10px] font-mono text-stone-500">0{idx + 1}</span>
                      <span className="block text-xs leading-snug font-medium text-[#171D19]">{focus}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="hidden lg:flex items-center gap-3 rounded-lg border border-stone-200 p-2 text-left hover:border-[#8A4938] hover:bg-[#FAF8F5] transition-colors"
                aria-label={`Explore next: ${nextFacility.name}`}
              >
                <img src={FACILITY_IMAGES[nextFacility.id]} alt="" className="h-14 w-20 shrink-0 rounded-md object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-[#8A4938]">Up next / {nextFacility.id}</span>
                  <span className="block truncate text-sm font-medium text-[#171D19]">{nextFacility.name}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#8A4938]" aria-hidden="true" />
              </button>

              {/* Live Synchronized Progress bar */}
              <div className="space-y-1 shrink-0">
                <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-stone-500">
                  <span>Scene {current.id} of 06</span>
                  <span className="line-clamp-1">{current.name}</span>
                </div>
                <div className="w-full h-1 bg-stone-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#8A4938] transition-all duration-300 ease-out rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Thumbnail Selector Strip (01 to 06) (Always fully visible at the bottom) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 sm:gap-2 shrink-0">
          {facilities.map((fac, idx) => {
            const isCur = idx === activeScene;
            return (
              <button
                key={fac.id}
                onClick={() => goToScene(idx)}
                className={`p-2 sm:p-2.5 rounded-sm border text-left transition-all duration-200 cursor-pointer ${
                  isCur
                    ? 'bg-white border-[#8A4938] shadow-sm -translate-y-0.5'
                    : 'bg-white/80 border-stone-200 hover:border-stone-400'
                }`}
              >
                <div className="text-[9px] sm:text-[10px] font-mono text-[#8A4938] font-bold">
                  {fac.id}
                </div>
                <div className="text-[10px] sm:text-[11px] font-serif text-[#171D19] line-clamp-1 mt-0.5 font-medium">
                  {fac.name}
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
