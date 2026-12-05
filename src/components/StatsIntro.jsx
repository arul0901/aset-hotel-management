import React, { useEffect, useRef } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { useTilt3D } from '../hooks/useTilt3D';
import { Award, TrendingUp, Utensils, GraduationCap, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  'Practical Classes',
  'Workshops & Guest Lectures',
  'Industry Visits',
  'Internships & Live Projects',
];

export default function StatsIntro() {
  const containerRef = useRef(null);
  const introTextRef = useRef(null);
  const imageCardRef = useRef(null);
  const stat0Ref = useRef(null);
  const stat2Ref = useRef(null);
  const stat3Ref = useRef(null);

  const { elementRef: tiltRef, glareRef } = useTilt3D({
    maxTilt: 6,
    perspective: 1200,
    scale: 1.015,
    glare: true,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = [CONTENT.stats[0].value, CONTENT.stats[2].value, CONTENT.stats[3].value];

    if (prefersReducedMotion) {
      if (stat0Ref.current) stat0Ref.current.textContent = `${targets[0]}%`;
      if (stat2Ref.current) stat2Ref.current.textContent = String(targets[1]);
      if (stat3Ref.current) stat3Ref.current.textContent = String(targets[2]);
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.set([introTextRef.current, imageCardRef.current], { autoAlpha: 0 });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          gsap.timeline({ defaults: { ease: 'power3.out' } })
            .fromTo(introTextRef.current, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.75 })
            .fromTo(imageCardRef.current, { autoAlpha: 0, y: 28, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.85 }, '-=0.55');

          const values = { placement: 0, labs: 0, programmes: 0 };
          gsap.to(values, {
            placement: targets[0],
            labs: targets[1],
            programmes: targets[2],
            duration: 1.4,
            ease: 'power2.out',
            onUpdate: () => {
              if (stat0Ref.current) stat0Ref.current.textContent = `${Math.floor(values.placement)}%`;
              if (stat2Ref.current) stat2Ref.current.textContent = String(Math.floor(values.labs));
              if (stat3Ref.current) stat3Ref.current.textContent = String(Math.floor(values.programmes));
            }
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="stats" ref={containerRef} className="relative z-30 overflow-hidden bg-[#faf8f5] py-8 sm:py-12 lg:py-14 border-t border-stone-200/70">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-orange-100/50 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-Column Editorial Intro */}
        <div className="mb-6 grid grid-cols-1 items-center gap-6 sm:mb-8 lg:grid-cols-12 lg:gap-8">
          <div ref={introTextRef} className="lg:col-span-7">
            <h2 className="max-w-4xl text-4xl font-semibold leading-[1.03] tracking-[-0.035em] text-[#171d19] sm:text-5xl lg:text-[4.15rem]">
              Learn It.{' '}
              <span className="text-aset-gradient">Live It. Love It.</span>
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:mt-4 sm:text-base sm:leading-7 lg:text-[1.05rem]">
              {CONTENT.intro.body}
            </p>

            {/* Interactive Hover Highlight Pills */}
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
              {HIGHLIGHTS.map((item) => (
                <a
                  key={item}
                  href="#practical-learning"
                  className="group/pill inline-flex items-center gap-1.5 rounded-full border border-stone-300/80 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ea580c]/50 hover:bg-gradient-to-r hover:from-orange-50 hover:to-rose-50 hover:text-[#171d19] hover:shadow-md"
                >
                  <span>{item}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#ea580c] opacity-60 transition-transform duration-300 group-hover/pill:translate-x-0.5 group-hover/pill:-translate-y-0.5 group-hover/pill:opacity-100" />
                </a>
              ))}
            </div>
          </div>

          {/* Right 3D Tilt Photo Showcase */}
          <div ref={imageCardRef} className="lg:col-span-5 perspective-1200">
            <figure
              ref={tiltRef}
              className="group relative isolate aspect-[1.25/1] overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-200 shadow-[0_24px_60px_-28px_rgba(40,26,18,0.45)] transition-shadow duration-500 hover:shadow-[0_32px_72px_-24px_rgba(234,88,12,0.28)] sm:aspect-[1.2/1] lg:aspect-[0.95/1] preserve-3d"
            >
              <div
                ref={glareRef}
                className="sheen-overlay absolute -inset-full z-30 opacity-0 pointer-events-none"
                aria-hidden="true"
              />
              <img
                src="/assets/images/intro-editorial.jpg"
                alt="A welcoming hospitality guest room with a sunlit private balcony"
                decoding="async"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#17130f]/80 via-[#17130f]/10 to-transparent transition-opacity duration-500 group-hover:opacity-90"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-3 bottom-3 z-20 rounded-xl border border-white/70 bg-white/95 p-2.5 shadow-lg backdrop-blur-md transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:bg-white group-hover:shadow-2xl sm:inset-x-4 sm:bottom-4 sm:p-3.5">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#ea580c]">
                  Department of Hotel Management &amp; Culinary Arts
                </span>
                <span className="mt-1 block text-xs font-medium leading-snug text-[#171d19] sm:text-sm">
                  Preparing Day One professionals through industry-integrated education.
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 4 Interactive Stat Cards with Hover Lift, Glow & Animated Accent Line */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          <div className="group relative overflow-hidden rounded-2xl border border-red-200/80 bg-white p-3.5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#dc2626]/50 hover:shadow-[0_18px_38px_-14px_rgba(220,38,38,0.22)] sm:p-4 lg:p-5">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-red-50/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative flex items-start justify-between">
              <div ref={stat0Ref} className="text-3xl font-bold tracking-tight text-[#dc2626] sm:text-5xl">
                0%
              </div>
              <Award className="h-5 w-5 text-[#dc2626]/70 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:text-[#dc2626]" />
            </div>
            <div className="relative mt-2 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.1em] text-stone-700 sm:text-xs">
              {CONTENT.stats[0].label}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#dc2626] transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-amber-200/80 bg-white p-3.5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#d97706]/50 hover:shadow-[0_18px_38px_-14px_rgba(217,119,6,0.22)] sm:p-4 lg:p-5">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-amber-50/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative flex items-start justify-between gap-1">
              <div className="text-xl font-bold leading-tight tracking-tight text-[#b96a00] sm:text-3xl lg:text-[2.25rem]">
                {CONTENT.stats[1].value}
              </div>
              <TrendingUp className="h-5 w-5 shrink-0 text-[#d97706]/70 transition-transform duration-300 group-hover:scale-110 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d97706]" />
            </div>
            <div className="relative mt-2 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.1em] text-stone-700 sm:text-xs">
              {CONTENT.stats[1].label}
            </div>
            <div className="relative mt-0.5 text-[10px] leading-snug text-stone-500 sm:text-[11px]">
              {CONTENT.stats[1].qualifier}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#d97706] transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-sky-200/80 bg-white p-3.5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#0284c7]/50 hover:shadow-[0_18px_38px_-14px_rgba(2,132,199,0.22)] sm:p-4 lg:p-5">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-50/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative flex items-start justify-between">
              <div ref={stat2Ref} className="text-3xl font-bold tracking-tight text-[#0284c7] sm:text-5xl">
                0
              </div>
              <Utensils className="h-5 w-5 text-[#0284c7]/70 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:text-[#0284c7]" />
            </div>
            <div className="relative mt-2 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.1em] text-stone-700 sm:text-xs">
              {CONTENT.stats[2].label}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#0284c7] transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-emerald-200/80 bg-white p-3.5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#16a34a]/50 hover:shadow-[0_18px_38px_-14px_rgba(22,163,74,0.22)] sm:p-4 lg:p-5">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-50/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative flex items-start justify-between">
              <div ref={stat3Ref} className="text-3xl font-bold tracking-tight text-[#16a34a] sm:text-5xl">
                0
              </div>
              <GraduationCap className="h-5 w-5 text-[#16a34a]/70 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:text-[#16a34a]" />
            </div>
            <div className="relative mt-2 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.1em] text-stone-700 sm:text-xs">
              {CONTENT.stats[3].label}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#16a34a] transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </div>
        </div>
      </div>
    </section>
  );
}
