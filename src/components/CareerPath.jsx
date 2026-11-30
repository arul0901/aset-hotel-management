import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { CONTENT } from '../data/hotelManagement.content';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { id: '01', navLabel: '01 — Begin', progress: 0 },
  { id: '02', navLabel: '02 — Lead', progress: 0.5 },
  { id: '03', navLabel: '03 — Beyond', progress: 1 },
];

const VENTURE_AREAS = [
  'Restaurants',
  'Cafés',
  'Bakeries',
  'Catering services',
  'Event management',
];

export default function CareerPath({ onOpenCounselling }) {
  const { startAs, growInto, experienceNote } = CONTENT.careers;

  const sectionRef = useRef(null);
  const introRef = useRef(null);
  const pinWrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const activeChapterRef = useRef(0);

  const [activeChapter, setActiveChapter] = useState(0);
  const [mobileChapter, setMobileChapter] = useState(0);
  const [isHorizontal, setIsHorizontal] = useState(false);

  // Preload chapter photography so horizontal entry has zero decode lag
  useEffect(() => {
    const imgs = [
      '/assets/images/gallery-service-1.jpg',
      '/assets/images/career-manager.jpg',
      '/assets/images/indian-royal-dining.jpg',
    ];
    imgs.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // 1. Editorial Section Intro Reveal (all viewports, respecting reduced motion)
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const introEl = introRef.current;
      if (!introEl) return;

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: introEl,
            start: 'top 82%',
            once: true,
          },
        });

        tl.fromTo(
          '.cp-intro-eyebrow',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
        )
          .fromTo(
            '.cp-intro-line',
            { yPercent: 105 },
            { yPercent: 0, duration: 0.85, stagger: 0.1, ease: 'power4.out' },
            '-=0.35'
          )
          .fromTo(
            '.cp-intro-desc',
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
            '-=0.45'
          )
          .fromTo(
            '.cp-intro-rule',
            { scaleX: 0 },
            { scaleX: 1, duration: 0.85, ease: 'power3.inOut' },
            '-=0.5'
          );
      }, introEl);

      return () => ctx.revert();
    });

    // 2. Desktop Pinned Horizontal Scroll (requires >= 1024px width & >= 620px height)
    mm.add(
      '(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)',
      () => {
        setIsHorizontal(true);
        const pinWrapper = pinWrapperRef.current;
        const track = trackRef.current;
        if (!pinWrapper || !track) return;

        const ctx = gsap.context(() => {
          // Exact pixel travel based on rendered track vs visible container (avoids scrollbar offset)
          const getTravel = () => Math.max(0, track.scrollWidth - pinWrapper.clientWidth);

          const horizontalTween = gsap.to(track, {
            x: () => -getTravel(),
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: pinWrapper,
              start: 'top top',
              end: () => `+=${getTravel()}`,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.18,
              invalidateOnRefresh: true,
              snap: {
                snapTo: [0, 0.5, 1],
                duration: { min: 0.2, max: 0.45 },
                delay: 0.1,
                ease: 'power2.out',
              },
              onUpdate: (self) => {
                if (progressBarRef.current) {
                  gsap.set(progressBarRef.current, { scaleX: self.progress });
                }
                const nextIdx = self.progress < 0.28 ? 0 : self.progress < 0.74 ? 1 : 2;
                if (activeChapterRef.current !== nextIdx) {
                  activeChapterRef.current = nextIdx;
                  setActiveChapter(nextIdx);
                }
              },
            },
          });

          scrollTriggerRef.current = horizontalTween.scrollTrigger;

          // Chapter 01 entry reveal
          gsap.fromTo(
            '.cp-ch1-mask',
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: pinWrapper,
                start: 'top 65%',
                once: true,
              },
            }
          );

          gsap.fromTo(
            '.cp-ch1-photo-wrap',
            { clipPath: 'inset(10% 0% 10% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.05,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: pinWrapper,
                start: 'top 65%',
                once: true,
              },
            }
          );

          gsap.fromTo(
            '.cp-ch1-role',
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.03,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: pinWrapper,
                start: 'top 55%',
                once: true,
              },
            }
          );

          // Subtle image parallax & scale linked to horizontal scroll
          gsap.fromTo(
            '.cp-ch1-img',
            { scale: 1.06, xPercent: 0 },
            {
              scale: 1,
              xPercent: -4,
              ease: 'none',
              scrollTrigger: {
                trigger: '.cp-chapter-1',
                containerAnimation: horizontalTween,
                start: 'left left',
                end: 'right left',
                scrub: true,
              },
            }
          );

          // Chapter 02 animations linked to horizontal progress
          gsap.fromTo(
            '.cp-ch2-mask',
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: '.cp-chapter-2',
                containerAnimation: horizontalTween,
                start: 'left 78%',
                once: true,
              },
            }
          );

          gsap.fromTo(
            '.cp-ch2-role',
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.045,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: '.cp-chapter-2',
                containerAnimation: horizontalTween,
                start: 'left 72%',
                once: true,
              },
            }
          );

          gsap.fromTo(
            '.cp-ch2-ascend-line',
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '.cp-chapter-2',
                containerAnimation: horizontalTween,
                start: 'left 70%',
                once: true,
              },
            }
          );

          gsap.fromTo(
            '.cp-ch2-img',
            { scale: 1.06, xPercent: 3 },
            {
              scale: 1,
              xPercent: -3,
              ease: 'none',
              scrollTrigger: {
                trigger: '.cp-chapter-2',
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );

          // Chapter 03 animations linked to horizontal progress
          gsap.fromTo(
            '.cp-ch3-mask',
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: '.cp-chapter-3',
                containerAnimation: horizontalTween,
                start: 'left 78%',
                once: true,
              },
            }
          );

          gsap.fromTo(
            '.cp-ch3-fade',
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: '.cp-chapter-3',
                containerAnimation: horizontalTween,
                start: 'left 70%',
                once: true,
              },
            }
          );

          gsap.fromTo(
            '.cp-ch3-img',
            { scale: 1.06, xPercent: 3 },
            {
              scale: 1,
              xPercent: -3,
              ease: 'none',
              scrollTrigger: {
                trigger: '.cp-chapter-3',
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'right right',
                scrub: true,
              },
            }
          );
        }, pinWrapper);

        // Refresh ScrollTrigger once fonts, images & viewport resize settle
        const onRefresh = () => ScrollTrigger.refresh();
        window.addEventListener('load', onRefresh);
        window.addEventListener('resize', onRefresh);
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(onRefresh);
        }

        return () => {
          window.removeEventListener('load', onRefresh);
          window.removeEventListener('resize', onRefresh);
          scrollTriggerRef.current = null;
          activeChapterRef.current = 0;
          setIsHorizontal(false);
          ctx.revert();
        };
      }
    );

    // 3. Mobile / Short-Viewport: keep chapter switching instant with zero opacity traps
    mm.add(
      '((max-width: 1023px), (max-height: 619px))',
      () => {
        setIsHorizontal(false);
        return undefined;
      }
    );

    return () => mm.revert();
  }, []);

  const handleNavigateChapter = (chapterIndex) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const targetProgress = CHAPTERS[chapterIndex]?.progress ?? 0;
    const targetScroll = st.start + (st.end - st.start) * targetProgress;
    if (window.__lenis) {
      window.__lenis.scrollTo(targetScroll);
    } else {
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });
    }
  };

  const isDarkNav = activeChapter === 2;

  return (
    <section
      id="careers"
      ref={sectionRef}
      aria-label="Career Pathways"
      className="bg-[#F7F4EE] text-[#171714] border-t border-[#E5DCD0] relative"
    >
      {/* =========================================================
          SECTION INTRODUCTION
      ========================================================= */}
      <div
        ref={introRef}
        className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10 pt-12 pb-3 sm:pt-16 sm:pb-4"
      >
        <div className="flex items-center justify-between gap-4 mb-4">
          <span className="cp-intro-eyebrow text-[10px] sm:text-[11px] font-mono tracking-[0.3em] text-[#947653] uppercase font-medium">
            CAREER PATHWAYS
          </span>
          <span className="cp-intro-eyebrow hidden sm:inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.22em] text-[#947653] uppercase">
            <span>Chapters 01 — 03</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C5A572]" aria-hidden="true" />
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.06] tracking-[-0.015em] text-[#171714]">
              <span className="block overflow-hidden pb-1 -mb-1">
                <span className="cp-intro-line block">Your Journey.</span>
              </span>
              <span className="block overflow-hidden pb-1 -mb-1">
                <span className="cp-intro-line block italic text-[#947653]">
                  Beyond the Classroom.
                </span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="cp-intro-desc text-xs sm:text-sm text-[#171714]/75 font-sans leading-relaxed max-w-md">
              Discover where a qualification in Hotel Management can take you — from your first
              professional opportunity to leading global hospitality brands and building ventures of
              your own.
            </p>
          </div>
        </div>

        {/* Minimal Decorative Line + Directional Cue */}
        <div className="hidden lg:flex mt-5 sm:mt-7 items-center gap-4">
          <div className="cp-intro-rule h-px flex-1 bg-[#171714]/15 origin-left" />
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#947653] shrink-0">
            Scroll to explore
          </span>
        </div>
      </div>

      {/* =========================================================
          MOBILE & TABLET CHAPTER SWITCHER (Compact Single-Screen Flow)
      ========================================================= */}
      <div className="lg:hidden max-w-[1320px] mx-auto px-4 sm:px-8 pb-4">
        <div
          role="tablist"
          aria-label="Career chapters"
          className="grid grid-cols-3 gap-1.5 p-1 bg-[#E5DCD0]/65 border border-[#171714]/10 rounded-lg"
        >
          {CHAPTERS.map((ch, idx) => {
            const isSelected = mobileChapter === idx;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setMobileChapter(idx)}
                className={`py-2 px-2 rounded-md font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#171714] text-[#F7F4EE] font-semibold shadow-xs'
                    : 'text-[#171714]/70 hover:text-[#171714]'
                }`}
              >
                {ch.navLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================
          PINNED HORIZONTAL TRACK (Desktop) / TABBED STAGE (Mobile)
      ========================================================= */}
      <div
        ref={pinWrapperRef}
        className="relative w-full lg:h-screen overflow-hidden"
      >
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row lg:h-full will-change-transform"
        >
          {/* -------------------------------------------------------
              CHAPTER 01 — THE BEGINNING
          ------------------------------------------------------- */}
          <article
            aria-label="Chapter 01: The Beginning"
            className={`cp-chapter-1 relative w-full lg:min-w-full lg:h-full shrink-0 bg-[#F7F4EE] text-[#171714] items-center lg:items-start py-6 sm:py-10 lg:py-0 px-4 sm:px-8 lg:px-10 overflow-hidden ${
              mobileChapter === 0 ? 'flex' : 'hidden lg:flex'
            }`}
          >
            {/* Oversized Decorative Stage Number */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-serif text-[7rem] sm:text-[11rem] lg:text-[18rem] leading-none text-[#171714]/[0.04] absolute top-2 right-4 lg:top-20 lg:left-8 lg:right-auto z-0"
            >
              01
            </span>

            <div className="max-w-[1280px] w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center lg:pt-[80px] lg:pb-[64px]">
              {/* Left 45% (5 cols): Heading, Description & Entry Roles */}
              <div className="lg:col-span-5 flex flex-col justify-center space-y-3 xl:space-y-4">
                <div className="cp-v-reveal flex items-center gap-3">
                  <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-[#947653] font-medium">
                    01 / 03
                  </span>
                  <span className="h-px w-6 sm:w-8 bg-[#C5A572]" aria-hidden="true" />
                  <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.26em] text-[#947653] uppercase">
                    DAY ONE LAUNCH
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.25rem] leading-[1.06] text-[#171714] font-normal">
                    <span className="block overflow-hidden pb-1 -mb-1">
                      <span className="cp-ch1-mask block">The</span>
                    </span>
                    <span className="block overflow-hidden pb-1 -mb-1">
                      <span className="cp-ch1-mask block italic text-[#947653]">Beginning.</span>
                    </span>
                  </h3>
                  <p className="cp-v-reveal mt-2 font-serif text-base sm:text-lg text-[#171714]/85 italic">
                    Every extraordinary hospitality career begins with a first opportunity.
                  </p>
                  <p className="cp-v-reveal mt-1 text-xs text-[#171714]/70 font-sans leading-relaxed max-w-md">
                    Explore entry-level opportunities across hospitality divisions, restaurants,
                    culinary establishments and guest services.
                  </p>
                </div>

                {/* Minimal Gold Connecting Line + Statistic */}
                <div className="cp-v-reveal flex items-baseline gap-3 pt-1.5 border-t border-[#C5A572]/40">
                  <span className="font-serif text-3xl sm:text-4xl text-[#171714] font-normal tabular-nums">
                    12
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#947653]">
                    Entry-level career pathways
                  </span>
                </div>

                {/* Refined Two-Column Editorial Typography List */}
                <ul className="grid grid-cols-2 gap-x-3 sm:gap-x-5 border-t border-[#171714]/10">
                  {startAs.map((role, idx) => (
                    <li
                      key={role}
                      className="cp-ch1-role cp-v-reveal flex items-baseline gap-1.5 sm:gap-2 py-1.5 border-b border-[#171714]/10 text-[11px] sm:text-xs font-sans text-[#171714]/90 leading-snug"
                    >
                      <span className="text-[9px] sm:text-[10px] font-mono text-[#947653] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right 55% (7 cols): Large Cinematic Hospitality Photograph */}
              <div className="lg:col-span-7 relative">
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute -left-6 top-1/2 w-10 h-px bg-[#C5A572] z-20"
                />
                <div className="cp-ch1-photo-wrap cp-v-reveal relative aspect-[21/9] sm:aspect-[16/9] lg:aspect-[16/11] lg:max-h-[min(56vh,470px)] w-full overflow-hidden bg-[#E5DCD0]">
                  <img
                    src="/assets/images/gallery-service-1.jpg"
                    alt="Young hospitality professionals preparing fine dining service in a luxury hotel environment"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="cp-ch1-img w-full h-full object-cover object-center will-change-transform"
                  />
                </div>
                <div className="lg:hidden mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setMobileChapter(1)}
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#947653] hover:text-[#171714] border-b border-[#C5A572] pb-1 cursor-pointer"
                  >
                    <span>Next: 02 — Lead</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* -------------------------------------------------------
              CHAPTER 02 — THE RISE
          ------------------------------------------------------- */}
          <article
            aria-label="Chapter 02: The Rise"
            className={`cp-chapter-2 relative w-full lg:min-w-full lg:h-full shrink-0 bg-[#E5DCD0] text-[#171714] items-center lg:items-start py-6 sm:py-10 lg:py-0 px-4 sm:px-8 lg:px-10 overflow-hidden border-t lg:border-t-0 lg:border-l border-[#171714]/10 ${
              mobileChapter === 1 ? 'flex' : 'hidden lg:flex'
            }`}
          >
            {/* Oversized Decorative Stage Number */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-serif text-[7rem] sm:text-[11rem] lg:text-[18rem] leading-none text-[#171714]/[0.05] absolute top-2 right-4 lg:top-20 lg:right-10 z-0"
            >
              02
            </span>

            {/* Subtle Architectural Line Graphic */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-20 bottom-20 left-1/2 w-px bg-[#171714]/10 pointer-events-none"
            />

            <div className="max-w-[1280px] w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center lg:pt-[80px] lg:pb-[64px]">
              {/* Left 50% (6 cols): Cinematic Leadership Photograph */}
              <div className="lg:col-span-6 order-2 lg:order-1 relative">
                <div className="cp-v-reveal relative aspect-[21/9] sm:aspect-[16/9] lg:aspect-[5/4] lg:max-h-[min(56vh,470px)] w-full overflow-hidden bg-[#171714]/10">
                  <img
                    src="/assets/images/career-manager.jpg"
                    alt="Hospitality general manager overseeing luxury hotel lobby operations"
                    loading="lazy"
                    decoding="async"
                    className="cp-ch2-img w-full h-full object-cover object-top will-change-transform"
                  />
                </div>
                <div className="lg:hidden mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setMobileChapter(2)}
                    className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#947653] hover:text-[#171714] border-b border-[#947653] pb-1 cursor-pointer"
                  >
                    <span>Next: 03 — Beyond</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right 50% (6 cols): Editorial Heading & Ascending Leadership List */}
              <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center space-y-3 xl:space-y-4">
                <div className="cp-v-reveal flex items-center gap-3">
                  <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.25em] text-[#947653] font-medium">
                    02 / 03
                  </span>
                  <span className="h-px w-6 sm:w-8 bg-[#947653]" aria-hidden="true" />
                  <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.26em] text-[#947653] uppercase">
                    INDUSTRY LEADERSHIP
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.25rem] leading-[1.06] text-[#171714] font-normal">
                    <span className="block overflow-hidden pb-1 -mb-1">
                      <span className="cp-ch2-mask block">From Talent</span>
                    </span>
                    <span className="block overflow-hidden pb-1 -mb-1">
                      <span className="cp-ch2-mask block italic text-[#947653]">
                        to Leadership.
                      </span>
                    </span>
                  </h3>
                  <p className="cp-v-reveal mt-2 font-serif text-base sm:text-lg text-[#171714]/85 italic">
                    Experience transforms ambition into expertise, and expertise into leadership.
                  </p>
                  <p className="cp-v-reveal mt-1 text-xs text-[#171714]/75 font-sans leading-relaxed max-w-md">
                    {experienceNote} Graduates can progress towards senior management and leadership
                    positions.
                  </p>
                </div>

                {/* Statistic */}
                <div className="cp-v-reveal flex items-baseline gap-3 pt-1.5 border-t border-[#947653]/40">
                  <span className="font-serif text-3xl sm:text-4xl text-[#171714] font-normal tabular-nums">
                    08
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#947653]">
                    Leadership opportunities
                  </span>
                </div>

                {/* Ascending Typography Arrangement with Progression Line (No Executive Badges) */}
                <div className="relative pl-4 sm:pl-5 border-t border-[#171714]/15 pt-1.5">
                  <div
                    aria-hidden="true"
                    className="cp-ch2-ascend-line absolute left-0 top-2.5 bottom-2.5 w-px bg-gradient-to-t from-[#947653]/30 via-[#C5A572] to-[#171714] origin-bottom"
                  />
                  <ul className="space-y-0.5">
                    {growInto.map((role, idx) => (
                      <li
                        key={role}
                        className="cp-ch2-role cp-v-reveal flex items-baseline justify-between py-1 border-b border-[#171714]/10 text-xs sm:text-[13px] font-sans text-[#171714]"
                        style={{ paddingLeft: isHorizontal ? `${idx * 4}px` : 0 }}
                      >
                        <span
                          className={
                            idx === growInto.length - 1
                              ? 'font-serif text-sm sm:text-base font-medium'
                              : 'font-medium'
                          }
                        >
                          {role}
                        </span>
                        <span className="text-[10px] font-mono text-[#947653] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>

          {/* -------------------------------------------------------
              CHAPTER 03 — BEYOND BOUNDARIES
          ------------------------------------------------------- */}
          <article
            aria-label="Chapter 03: Beyond Boundaries"
            className={`cp-chapter-3 relative w-full lg:min-w-full lg:h-full shrink-0 bg-[#171714] text-[#F7F4EE] items-center lg:items-start py-8 sm:py-12 lg:py-0 px-4 sm:px-8 lg:px-10 overflow-hidden ${
              mobileChapter === 2 ? 'flex' : 'hidden lg:flex'
            }`}
          >
            {/* Full-Width Cinematic Photograph with Controlled Dual-Gradient Scrim */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img
                src="/assets/images/indian-royal-dining.jpg"
                alt="Independent contemporary hospitality and fine dining room"
                loading="lazy"
                decoding="async"
                className="cp-ch3-img w-full h-full object-cover object-center opacity-45 will-change-transform"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#171714]/96 via-[#171714]/84 to-[#171714]/45"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171714]/92 via-transparent to-[#171714]/45"
              />
            </div>

            {/* Oversized Decorative Stage Number */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-serif text-[7rem] sm:text-[11rem] lg:text-[18rem] leading-none text-[#F7F4EE]/[0.05] absolute top-2 right-4 lg:top-20 lg:right-10 z-10"
            >
              03
            </span>

            <div className="max-w-[1280px] w-full mx-auto relative z-20 lg:pt-[84px] lg:pb-[64px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
                {/* Left Column: Main Heading & Narrative */}
                <div className="lg:col-span-6 space-y-3.5">
                  <div className="cp-v-reveal flex items-center gap-3">
                    <span className="text-[11px] font-mono tracking-[0.25em] text-[#C5A572] font-medium">
                      03 / 03
                    </span>
                    <span className="h-px w-8 bg-[#C5A572]" aria-hidden="true" />
                    <span className="text-[11px] font-mono tracking-[0.28em] text-[#C5A572] uppercase">
                      BEYOND HOTELS
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-[3.5rem] leading-[1.06] text-[#F7F4EE] font-normal">
                    <span className="block overflow-hidden pb-1 -mb-1">
                      <span className="cp-ch3-mask block">The World</span>
                    </span>
                    <span className="block overflow-hidden pb-1 -mb-1">
                      <span className="cp-ch3-mask block italic text-[#C5A572]">
                        Is Your Next Step.
                      </span>
                    </span>
                  </h3>

                  <p className="cp-ch3-fade cp-v-reveal font-serif text-base sm:text-xl text-[#F7F4EE]/95 italic max-w-lg">
                    Your hospitality journey does not have to end within the walls of a hotel.
                  </p>

                  <p className="cp-ch3-fade cp-v-reveal text-xs sm:text-sm text-[#F7F4EE]/80 font-sans leading-relaxed max-w-md">
                    Explore opportunities in postgraduate education, business ownership and
                    independent hospitality ventures.
                  </p>
                </div>

                {/* Right Column: Two Open Editorial Pathways + Final CTA */}
                <div className="lg:col-span-6 space-y-5 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#F7F4EE]/25 pt-5">
                    {/* Pathway 01 — Higher Education */}
                    <div className="cp-ch3-fade cp-v-reveal space-y-2">
                      <span className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#C5A572] block">
                        Pathway 01 — Higher Education
                      </span>
                      <h4 className="font-serif text-xl sm:text-2xl text-[#F7F4EE] font-normal">
                        Master&apos;s Degree
                      </h4>
                      <p className="text-xs sm:text-sm text-[#F7F4EE]/80 font-sans leading-relaxed">
                        MBA in Hospitality Management and related postgraduate university studies.
                      </p>
                    </div>

                    {/* Pathway 02 — Entrepreneurship */}
                    <div className="cp-ch3-fade cp-v-reveal space-y-2">
                      <span className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#C5A572] block">
                        Pathway 02 — Entrepreneurship
                      </span>
                      <h4 className="font-serif text-xl sm:text-2xl text-[#F7F4EE] font-normal">
                        Build Something of Your Own
                      </h4>
                      <p className="text-xs text-[#F7F4EE]/75 font-sans">
                        Explore business opportunities in:
                      </p>
                      <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-3 gap-y-1 text-xs sm:text-[13px] font-sans text-[#F7F4EE]/90">
                        {VENTURE_AREAS.map((area) => (
                          <li key={area} className="flex items-center gap-2">
                            <span className="w-2.5 h-px bg-[#C5A572] shrink-0" aria-hidden="true" />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Final Call to Action */}
                  <div className="cp-ch3-fade cp-v-reveal pt-5 border-t border-[#F7F4EE]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs sm:text-sm text-[#F7F4EE]/80 font-sans max-w-xs">
                      Connect with our placement team to explore your professional possibilities.
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenCounselling?.()}
                      className="group inline-flex items-center gap-3 min-h-[44px] pb-1 border-b border-[#C5A572] text-[#F7F4EE] hover:text-[#C5A572] font-mono text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer self-start sm:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A572]"
                    >
                      <span>Discuss Your Career Goals</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#C5A572] transition-transform duration-300 group-hover:translate-x-1.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* =========================================================
            PERSISTENT CHAPTER NAVIGATION (Desktop Pinned Mode)
        ========================================================= */}
        {isHorizontal && (
          <nav
            aria-label="Career chapters navigation"
            className={`hidden lg:flex items-center justify-between gap-8 absolute bottom-5 left-10 right-10 max-w-[1280px] mx-auto z-30 pt-3.5 border-t transition-colors duration-300 ${
              isDarkNav
                ? 'border-[#F7F4EE]/20 text-[#F7F4EE]'
                : 'border-[#171714]/15 text-[#171714]'
            }`}
          >
            {/* Animated Horizontal Progress Line */}
            <div
              ref={progressBarRef}
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[1.5px] bg-[#C5A572] origin-left scale-x-0"
            />

            <div className="flex items-center gap-8">
              {CHAPTERS.map((ch, idx) => {
                const isActive = activeChapter === idx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleNavigateChapter(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`font-mono text-[11px] uppercase tracking-[0.22em] transition-opacity duration-200 cursor-pointer focus:outline-none focus-visible:underline ${
                      isActive
                        ? 'opacity-100 font-semibold'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    {ch.navLabel}
                  </button>
                );
              })}
            </div>

            <div className="font-mono text-[11px] tracking-[0.24em] tabular-nums opacity-85">
              {CHAPTERS[activeChapter].id} / 03
            </div>
          </nav>
        )}
      </div>
    </section>
  );
}
