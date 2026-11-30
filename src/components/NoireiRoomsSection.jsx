import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ROOMS_DATA = [
  {
    id: 'suite-01',
    num: '01',
    badge: 'SUITE 01 · 5-STAR ROYAL SUITE',
    title: 'The Grand Chola Presidential Suite',
    subtitle: 'Opera PMS & Royal Protocol',
    rate: '5-Star Luxury Living Lab',
    desc: 'VIP guest protocol, traditional Aarti and floral welcoming ceremony, silk drapery styling, and Opera PMS reservation management modeled after premier luxury hotels in Chennai and across India.',
    image: '/assets/images/indian-palace-suite.jpg',
    alt: 'The Grand Chola Presidential Suite Simulation at ASET College'
  },
  {
    id: 'villa-02',
    num: '02',
    badge: 'VILLA 02 · RESORT OPERATIONS',
    title: 'Kerala Backwaters Heritage Villa',
    subtitle: 'Resort Operations & Butler Care',
    rate: 'Eco-Resort Protocol Lab',
    desc: 'Private pool villa hospitality, authentic Ayurvedic wellness retreat management, teakwood housekeeping aesthetics, and South Indian luxury resort guest handling.',
    image: '/assets/images/indian-heritage-villa.jpg',
    alt: 'Kerala Backwaters Heritage Villa Simulation at ASET College'
  },
  {
    id: 'kitchen-03',
    num: '03',
    badge: 'KITCHEN 03 · CULINARY ARTS',
    title: 'Royal Dum Pukht & Tandoor Suite',
    subtitle: 'Awadhi, Chettinad & Tandoor Craft',
    rate: 'Commercial Indian Kitchen',
    desc: 'Clay tandoor oven mastery, slow-cooked Awadhi dum biryani, Chettinad spice blending, coastal seafood curation, and high-volume commercial Indian banquet cookery.',
    image: '/assets/images/indian-chef-curry.jpg',
    alt: 'Royal Dum Pukht and Tandoor Kitchen at ASET College'
  },
  {
    id: 'bakery-04',
    num: '04',
    badge: 'STUDIO 04 · PASTRY & MITHAI',
    title: 'Traditional Indian Mithai & Bakery',
    subtitle: 'Halwai Craft & Modern Patisserie',
    rate: 'Artisan Confectionery Studio',
    desc: 'Traditional ghee confections, Mysore Pak, silver-leaf craftsmanship, slow-fermented artisan breads, and fusion Indian desserts trained by master Halwais and pastry chefs.',
    image: '/assets/images/indian-sweets-bakery.jpg',
    alt: 'Indian Mithai and Bakery Studio at ASET College'
  },
  {
    id: 'bar-05',
    num: '05',
    badge: 'RESTAURANT 05 · ROYAL DINING',
    title: 'Darbar Fine Dining & Royal Thali',
    subtitle: 'Silver Service & Mock Bar Mixology',
    rate: '40-Cover Live Restaurant',
    desc: 'Traditional Indian silver thali service, tableside flambé craft, South Indian filter coffee ceremony, and non-alcoholic mocktail mixology in an authentic fine-dining simulation.',
    image: '/assets/images/indian-thali-dining.jpg',
    alt: 'Darbar Fine Dining and Royal Thali Restaurant at ASET College'
  },
  {
    id: 'cabin-06',
    num: '06',
    badge: 'CABIN 06 · AVIATION & CRUISE',
    title: 'First-Class In-Flight & Cruise Suite',
    subtitle: 'Aviation & Maritime Hospitality',
    rate: 'Autonomous Diploma Lab',
    desc: 'Air India and premier airline passenger service protocols, international maritime steward standards, first-class galley management, and global passenger relations.',
    image: '/assets/images/career-cruise.jpg',
    alt: 'First-Class Aviation Cabin and Cruise Hospitality at ASET College'
  }
];

export default function NoireiRoomsSection({ onOpenCounselling }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  // Preload all 6 images for 60fps responsiveness
  useEffect(() => {
    ROOMS_DATA.forEach((room) => {
      const img = new Image();
      img.src = room.image;
    });
  }, []);

  // GSAP Horizontal Pinned Scroll on Desktop (Matching Noirei's Rooms Sticky Stage)
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getScrollAmount = () => {
        const trackWidth = track.scrollWidth;
        const windowWidth = window.innerWidth;
        return -(trackWidth - windowWidth + 80);
      };

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${track.scrollWidth - window.innerWidth + 400}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.18,
          invalidateOnRefresh: true
        }
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  // Mobile horizontal scroll spy
  const handleMobileScroll = (e) => {
    const container = e.target;
    const cardWidth = container.firstElementChild?.clientWidth || 280;
    const scrollLeft = container.scrollLeft;
    const newIdx = Math.round(scrollLeft / (cardWidth + 16));
    if (newIdx !== activeMobileIndex && newIdx >= 0 && newIdx < ROOMS_DATA.length) {
      setActiveMobileIndex(newIdx);
    }
  };

  const scrollToCard = (idx) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const card = container.children[idx];
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      }
    }
  };

  return (
    <section
      id="suites-villas"
      ref={sectionRef}
      className="py-12 sm:py-16 lg:py-0 bg-[#0d0c0a] text-white relative overflow-hidden"
      aria-label="Rooms, Suites and Luxury Training Villas"
    >
      {/* Background Radial Ambiance */}
      <div 
        className="absolute inset-0 bg-radial from-[#1A1A17] via-[#0E0E0C] to-[#0A0A09] opacity-80 pointer-events-none" 
        aria-hidden="true" 
      />

      {/* ========================================================= */}
      {/* MOBILE / TABLET VIEWPORT (< 1024px)                       */}
      {/* ========================================================= */}
      <div className="lg:hidden px-4 sm:px-6 relative z-10">
        
        {/* Phone Header matching reference */}
        <div className="mb-6 space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-6 h-[1.5px] bg-[#B99A6B]" aria-hidden="true" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#B99A6B] uppercase font-semibold">
              02 · ROYAL INDIAN HOSPITALITY &amp; SUITES
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl text-white font-light tracking-tight leading-tight">
            Rooms, suites &amp; villas
          </h2>

          <p className="text-xs sm:text-sm text-stone-300 font-sans font-light leading-relaxed max-w-xl">
            Inspired by India's grand palace hotels—Taj, ITC Grand Chola &amp; Oberoi. Simulated five-star guest suites, resort villas, and royal banquet production labs where students master the art of Atithi Devo Bhava.
          </p>

          <div className="pt-1">
            <a
              href="#counselling"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenCounselling) onOpenCounselling('Rooms, Suites & Villas');
              }}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#FAF8F5] hover:text-[#B99A6B] transition-colors"
            >
              <span>Explore all Indian suites</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B99A6B]" />
            </a>
          </div>
        </div>

        {/* Mobile Swipeable Track */}
        <div
          ref={scrollContainerRef}
          onScroll={handleMobileScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-none -mx-4 px-4 sm:-mx-6 sm:px-6"
        >
          {ROOMS_DATA.map((room) => (
            <div
              key={room.id}
              className="snap-start shrink-0 w-[280px] sm:w-[320px] h-[400px] sm:h-[440px] rounded-2xl overflow-hidden relative border border-white/10 bg-stone-900 group"
            >
              <img
                src={room.image}
                alt={room.alt}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent pointer-events-none" />

              {/* Top Badge */}
              <div className="absolute top-3 left-3 z-10">
                <span className="px-2.5 py-0.5 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-[9px] font-mono text-white tracking-widest uppercase">
                  {room.num} / 06
                </span>
              </div>

              {/* Bottom Details */}
              <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col items-start gap-1.5 z-10">
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#B99A6B] font-semibold">
                  {room.rate}
                </span>

                <h3 className="font-serif text-lg sm:text-xl text-white font-light leading-snug">
                  {room.title}
                </h3>

                <p className="text-[11px] text-stone-300 font-sans line-clamp-2 leading-relaxed">
                  {room.desc}
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => onOpenCounselling && onOpenCounselling(room.title)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-white hover:text-[#B99A6B] transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3 h-3 text-[#B99A6B]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Dot Indicators */}
        <div className="flex justify-center items-center gap-1.5 pt-3">
          {ROOMS_DATA.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToCard(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeMobileIndex ? 'w-6 bg-[#B99A6B]' : 'w-1.5 bg-white/20'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>

      {/* ========================================================= */}
      {/* DESKTOP PINNED HORIZONTAL TRACK (lg: >= 1024px)           */}
      {/* ========================================================= */}
      <div className="hidden lg:flex items-center h-screen w-full relative z-10 overflow-hidden">
        <div
          ref={trackRef}
          className="flex items-center gap-8 pl-12 xl:pl-20 pr-12 xl:pr-24 h-full py-12 shrink-0"
        >
          {/* 1. Header Panel (Sticky Left Anchor) */}
          <div className="w-[380px] xl:w-[420px] shrink-0 flex flex-col justify-between h-[460px] p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-[1.5px] bg-[#B99A6B]" aria-hidden="true" />
                <span className="text-[10px] font-mono tracking-[0.25em] text-[#B99A6B] uppercase font-semibold">
                  02 · ROYAL INDIAN HOSPITALITY &amp; SUITES
                </span>
              </div>

              <h2 className="font-serif text-3xl xl:text-4xl text-white font-light tracking-tight leading-tight mb-4">
                Rooms, suites &amp; villas
              </h2>

              <p className="text-sm text-stone-300 font-sans font-light leading-relaxed mb-6">
                Inspired by India's grand luxury hotels—Taj, ITC Grand Chola &amp; Oberoi. Simulated five-star living suites, South Indian resort villas, and royal banquet production labs where students master the art of Atithi Devo Bhava.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <a
                href="#counselling"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenCounselling) onOpenCounselling('Rooms, Suites & Villas');
                }}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] font-semibold text-white hover:text-[#B99A6B] transition-colors group/link"
              >
                <span>View all Indian suites &amp; villas</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B99A6B] transform group-hover/link:translate-x-1.5 transition-transform" />
              </a>

              <div className="flex items-center gap-2 text-[11px] font-mono text-stone-400">
                <Sparkles className="w-3.5 h-3.5 text-[#B99A6B]" />
                <span>6 Indian Practical Living Environments</span>
              </div>
            </div>
          </div>

          {/* 2. Horizontal Cards Track (6 Cards) */}
          {ROOMS_DATA.map((room) => (
            <div
              key={room.id}
              className="w-[320px] xl:w-[350px] h-[460px] rounded-2xl overflow-hidden relative border border-white/10 bg-stone-900 shrink-0 group shadow-2xl transition-all duration-500 hover:border-[#B99A6B]/50"
            >
              {/* Image with Luxury Hover Zoom */}
              <img
                src={room.image}
                alt={room.alt}
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Cinematic Vignette */}
              <div 
                className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent pointer-events-none" 
                aria-hidden="true" 
              />

              {/* Top Corner Pill Badge */}
              <div className="absolute top-4 left-4 z-10 flex items-center justify-between right-4">
                <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-mono text-white tracking-widest uppercase">
                  {room.num} / 06
                </span>
                <span className="text-[10px] font-mono text-[#B99A6B] tracking-wider uppercase bg-black/50 px-2 py-0.5 rounded">
                  {room.subtitle}
                </span>
              </div>

              {/* Bottom Overlay Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col items-start gap-2 z-10">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#B99A6B] font-semibold">
                  {room.rate}
                </span>

                <h3 className="font-serif text-xl xl:text-2xl text-white font-light leading-snug">
                  {room.title}
                </h3>

                <p className="text-xs text-stone-300 font-sans leading-relaxed line-clamp-3 font-light">
                  {room.desc}
                </p>

                <div className="pt-3 w-full flex items-center justify-between border-t border-white/10 mt-1">
                  <button
                    onClick={() => onOpenCounselling && onOpenCounselling(room.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-white hover:text-[#B99A6B] transition-colors group/btn cursor-pointer"
                  >
                    <span>Request Details</span>
                    <ArrowRight className="w-3 h-3 text-[#B99A6B] transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                  <span className="text-[11px] font-mono text-stone-400">
                    ASET Lab
                  </span>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
