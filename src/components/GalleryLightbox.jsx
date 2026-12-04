import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

// 5-column editorial mosaic matching the studio lookbook layout,
// collapsing cleanly to a balanced 2-column mobile grid.
const MOSAIC_COLUMNS = [
  [
    {
      id: '01',
      name: 'Commercial Kitchen Lab',
      category: '01 · Food Production',
      desc: 'Hands-on training in regional Indian gastronomy, tandoor cookery and commercial production.',
      image: '/assets/images/indian-chef-curry.jpg',
      weight: 1.25,
    },
    {
      id: '02',
      name: 'Tandoor & Live Grill',
      category: '01 · Food Production',
      desc: 'Dedicated clay-oven and live kitchen station for regional Indian culinary mastery.',
      image: '/assets/images/indian-tandoor-chef.jpg',
      weight: 0.85,
    },
    {
      id: '03',
      name: 'Culinary Prep Studio',
      category: '01 · Food Production',
      desc: 'Stainless-steel culinary workstations built to five-star hotel brigade standards.',
      image: '/assets/images/gallery-kitchen-1.jpg',
      weight: 0.90,
    },
  ],
  [
    {
      id: '04',
      name: 'Housekeeping & Guest Suite',
      category: '05 · Accommodation',
      desc: 'Five-star suite styling, linen care, and room management matching Taj and ITC Grand Chola.',
      image: '/assets/images/indian-palace-suite.jpg',
      weight: 1.35,
      featured: true,
    },
    {
      id: '05',
      name: 'Bakery & Patisserie',
      category: '02 · Bakery',
      desc: 'Artisan breads, French patisserie, chocolate tempering and plated desserts.',
      image: '/assets/images/gallery-pastry-1.jpg',
      weight: 1.05,
    },
    {
      id: '06',
      name: 'Artisan Bread & Mithai',
      category: '02 · Bakery',
      desc: 'Commercial deck ovens, dough sheeters and traditional confectionery prep.',
      image: '/assets/images/lab-bakery.jpg',
      weight: 0.60,
    },
  ],
  [
    {
      id: '07',
      name: 'Training Restaurant',
      category: '03 · F&B Service',
      desc: 'Silver service, Gueridon flambé tableside service and fine-dining etiquette.',
      image: '/assets/images/lab-restaurant.jpg',
      weight: 0.70,
    },
    {
      id: '08',
      name: 'Royal Banquet & Thali',
      category: '03 · F&B Service',
      desc: 'Large-format banquet setups, silver thali service and formal table styling.',
      image: '/assets/images/indian-thali-dining.jpg',
      weight: 1.60,
    },
    {
      id: '09',
      name: 'Mocktail & Beverage Bar',
      category: '03 · F&B Service',
      desc: 'Barista craft, mocktail mixology and beverage inventory operations.',
      image: '/assets/images/gallery-bar-1.jpg',
      weight: 0.70,
    },
  ],
  [
    {
      id: '10',
      name: 'Front Office & Concierge',
      category: '04 · Rooms Division',
      desc: 'Atithi Devo Bhava guest reception, Opera PMS software, reservations and 5-star concierge.',
      image: '/assets/images/lab-frontoffice.jpg',
      weight: 1.15,
    },
    {
      id: '11',
      name: 'Grand Lobby Simulation',
      category: '04 · Rooms Division',
      desc: 'Check-in, check-out, bell desk coordination and VIP guest handling.',
      image: '/assets/images/indian-palace-hotel.jpg',
      weight: 0.90,
    },
    {
      id: '12',
      name: 'Grooming & Soft Skills',
      category: '06 · Professionalism',
      desc: 'Executive grooming, hospitality etiquette and international communication labs.',
      image: '/assets/images/lab-grooming.jpg',
      weight: 0.95,
    },
  ],
  [
    {
      id: '13',
      name: 'Hospitality Tech & Safety',
      category: '06 · Tech & FSSAI',
      desc: 'Computer operations, digital POS systems and FSSAI food safety hygiene standards.',
      image: '/assets/images/lab-technology.jpg',
      weight: 1.10,
    },
    {
      id: '14',
      name: 'Chennai Campus',
      category: 'Campus · Irulapalayam',
      desc: 'Full-scale practical culinary, F&B, front office and housekeeping labs in Chennai.',
      image: '/assets/images/campus-chennai.jpg',
      weight: 1.30,
    },
    {
      id: '15',
      name: 'Coimbatore Campus',
      category: 'Campus · Saravanampatti',
      desc: 'Dedicated hospitality & culinary training infrastructure at our Coimbatore campus.',
      image: '/assets/images/campus-coimbatore.jpg',
      weight: 0.60,
    },
  ],
];

const ALL_ITEMS = MOSAIC_COLUMNS.flat();

export default function GalleryLightbox() {
  const [activeIndex, setActiveIndex] = useState(null);
  const triggerRef = useRef(null);
  const closeBtnRef = useRef(null);

  const activePhoto = activeIndex !== null ? ALL_ITEMS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const rafId = requestAnimationFrame(() => closeBtnRef.current?.focus());
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
        triggerRef.current?.focus();
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % ALL_ITEMS.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i - 1 + ALL_ITEMS.length) % ALL_ITEMS.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const openItem = (id, e) => {
    triggerRef.current = e.currentTarget;
    const idx = ALL_ITEMS.findIndex((item) => item.id === id);
    if (idx !== -1) setActiveIndex(idx);
  };

  return (
    <section id="infrastructure" className="py-12 sm:py-20 lg:py-28 bg-white border-t border-stone-200 relative z-30">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-12 gap-2.5 sm:gap-4 px-1">
          <div>
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.24em] sm:tracking-[0.28em] text-[#8A4938] uppercase block mb-1.5 sm:mb-2 font-semibold">
              Training Facilities (01–06)
            </span>
            <h2 className="font-serif text-2xl sm:text-5xl text-[#171D19] font-normal leading-[1.08]">
              CAMPUS INFRASTRUCTURE{' '}
              <span className="italic text-[#8A4938]">&amp; TRAINING LABS.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 max-w-sm font-sans">
            Explore our six departmental training laboratories and dual-campus spaces. Tap any frame to inspect.
          </p>
        </div>

        {/* Desktop 5-Column Studio Mosaic with Flush Bottom Baseline */}
        <div className="hidden lg:grid grid-cols-5 gap-2.5 h-[680px] xl:h-[750px] 2xl:h-[820px]">
          {MOSAIC_COLUMNS.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-2.5 h-full min-h-0">
              {col.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => openItem(item.id, e)}
                  aria-label={`Inspect ${item.name}`}
                  style={{ flex: `${item.weight} 1 0%` }}
                  className="group relative w-full min-h-0 overflow-hidden bg-stone-100 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4938]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <span
                    className={`absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-white/95 backdrop-blur-sm text-[#171D19] text-[11px] font-sans font-medium shadow-md transition-all duration-300 ${
                      item.featured
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0'
                    }`}
                  >
                    <span>{item.name}</span>
                    <ArrowRight className="w-3 h-3 text-[#8A4938] transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Mobile & Tablet Compact Balanced Mosaic */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:hidden gap-2">
          {ALL_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => openItem(item.id, e)}
              aria-label={`Inspect ${item.name}`}
              className={`group relative w-full overflow-hidden bg-stone-100 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4938] ${
                idx % 5 === 0 ? 'col-span-2 aspect-[16/9] sm:col-span-1 sm:aspect-[4/3]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <span className="absolute bottom-1.5 left-1.5 right-1.5 inline-flex items-center justify-between gap-1 px-2 py-1 rounded-sm bg-white/95 text-[#171D19] text-[10px] sm:text-[11px] font-sans font-medium shadow-sm">
                <span className="truncate">{item.name}</span>
                <ArrowRight className="w-2.5 h-2.5 text-[#8A4938] shrink-0" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.name}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-fadeIn"
          onClick={() => {
            setActiveIndex(null);
            triggerRef.current?.focus();
          }}
        >
          <div
            className="relative max-w-5xl w-full bg-white border border-stone-200 rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setActiveIndex(null);
                triggerRef.current?.focus();
              }}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-sm bg-white/95 border border-stone-200 text-[#171D19] hover:text-[#8A4938] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#8A4938]"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] max-h-[70vh] bg-stone-950 flex items-center justify-center">
              <img
                src={activePhoto.image}
                alt={activePhoto.name}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i - 1 + ALL_ITEMS.length) % ALL_ITEMS.length)}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/95 border border-stone-200 text-[#171D19] hover:text-[#8A4938] shadow-md transition-transform active:scale-95"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex((i) => (i + 1) % ALL_ITEMS.length)}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/95 border border-stone-200 text-[#171D19] hover:text-[#8A4938] shadow-md transition-transform active:scale-95"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-stone-200">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#8A4938] font-semibold">
                  {activePhoto.category} · {activeIndex + 1} / {ALL_ITEMS.length}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#171D19] mt-0.5">
                  {activePhoto.name}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1 font-sans">
                  {activePhoto.desc}
                </p>
              </div>
              <div className="text-xs font-mono text-stone-500 shrink-0 hidden sm:block">
                Use ← → keys · ESC to close
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
