import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const GALLERY_FACILITIES = [
  {
    id: '01',
    name: 'Modern Food Production Kitchen',
    desc: 'Hands-on training in regional Indian gastronomy, tandoor cookery and commercial production.',
    image: '/assets/images/indian-chef-curry.jpg'
  },
  {
    id: '02',
    name: 'Bakery & Confectionery Lab',
    desc: 'Traditional Indian mithai craftsmanship, artisan breads and French patisserie.',
    image: '/assets/images/indian-sweets-bakery.jpg'
  },
  {
    id: '03',
    name: 'Training Restaurant & Bar',
    desc: 'Royal Indian silver thali banqueting, Gueridon service and mocktail mixology.',
    image: '/assets/images/indian-thali-dining.jpg'
  },
  {
    id: '04',
    name: 'Front Office Lab',
    desc: 'Atithi Devo Bhava guest reception, Opera PMS software, reservations and 5-star concierge.',
    image: '/assets/images/indian-hotel-lobby.jpg'
  },
  {
    id: '05',
    name: 'Housekeeping Lab & Training Guest Room',
    desc: 'Five-star suite styling, linen care, and room management matching Taj and ITC Grand Chola.',
    image: '/assets/images/indian-palace-suite.jpg'
  },
  {
    id: '06',
    name: 'Hospitality Technology & Food Safety',
    desc: 'Computer operations, digital POS systems and FSSAI food safety hygiene standards.',
    image: '/assets/images/lab-technology.jpg'
  }
];

export default function GalleryLightbox() {
  const [activePhoto, setActivePhoto] = useState(null);
  const triggerRef = useRef(null);

  // Keyboard navigation for accessible lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!activePhoto) return;
      if (e.key === 'Escape') {
        setActivePhoto(null);
        triggerRef.current?.focus();
      }
      if (e.key === 'ArrowRight') {
        const nextIdx = (activePhoto.index + 1) % GALLERY_FACILITIES.length;
        setActivePhoto({ ...GALLERY_FACILITIES[nextIdx], index: nextIdx });
      }
      if (e.key === 'ArrowLeft') {
        const prevIdx =
          (activePhoto.index - 1 + GALLERY_FACILITIES.length) % GALLERY_FACILITIES.length;
        setActivePhoto({ ...GALLERY_FACILITIES[prevIdx], index: prevIdx });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto]);

  const openLightbox = (item, index, e) => {
    triggerRef.current = e.currentTarget;
    setActivePhoto({ ...item, index });
  };

  return (
    <section id="infrastructure" className="py-24 sm:py-32 bg-[#FAF8F5] border-t border-stone-200 relative perspective-1200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-mono tracking-[0.3em] text-[#8A4938] uppercase block mb-3 font-semibold">
              Training Facilities (01–06)
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#171D19] font-normal leading-tight">
              CAMPUS INFRASTRUCTURE <br />
              <span className="italic text-[#8A4938]">&amp; TRAINING LABS.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 max-w-sm font-sans">
            Asymmetric showcase of our six verified departmental training laboratories. Click any space to launch the full-screen inspector.
          </p>
        </div>

        {/* Asymmetric 3D Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_FACILITIES.map((fac, index) => {
            const isTall = index === 0 || index === 3;

            return (
              <div
                key={fac.id}
                onClick={(e) => openLightbox(fac, index, e)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(fac, index, e);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View full details of ${fac.name}`}
                className={`group relative rounded-sm overflow-hidden border border-stone-300 bg-white cursor-pointer transition-all duration-500 hover:border-[#8A4938] shadow-3d-card hover:shadow-3d-hover hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-[#8A4938] ${
                  isTall ? 'md:row-span-2' : ''
                }`}
              >
                <div className={`relative w-full ${isTall ? 'h-[460px] md:h-full' : 'h-[260px] sm:h-[300px]'}`}>
                  <img
                    src={fac.image}
                    alt={fac.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-90 group-hover:opacity-75 transition-opacity" />

                  {/* Mono Label with 3D shadow */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/95 backdrop-blur-md border border-stone-200 text-[#8A4938] font-mono text-[10px] uppercase tracking-wider rounded-sm font-semibold shadow-xs">
                      Facility {fac.id}
                    </span>
                  </div>

                  {/* Maximize Icon */}
                  <div className="absolute top-4 right-4 p-2 rounded-sm bg-white/80 border border-stone-200 text-[#171D19] opacity-0 group-hover:opacity-100 transition-all group-hover:scale-110">
                    <Maximize2 className="w-4 h-4 text-[#8A4938]" />
                  </div>

                  {/* Details Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-1.5 text-white">
                    <h3 className="font-serif text-lg sm:text-xl text-white leading-snug group-hover:text-amber-200 transition-colors">
                      {fac.name}
                    </h3>
                    <p className="text-xs text-stone-200 font-sans line-clamp-2">
                      {fac.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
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
            setActivePhoto(null);
            triggerRef.current?.focus();
          }}
        >
          <div
            className="relative max-w-5xl w-full bg-white border border-stone-200 rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => {
                setActivePhoto(null);
                triggerRef.current?.focus();
              }}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-sm bg-white/90 border border-stone-200 text-[#171D19] hover:text-[#8A4938] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#8A4938]"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={() => {
                const prevIdx =
                  (activePhoto.index - 1 + GALLERY_FACILITIES.length) %
                  GALLERY_FACILITIES.length;
                setActivePhoto({ ...GALLERY_FACILITIES[prevIdx], index: prevIdx });
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-sm bg-white/90 border border-stone-200 text-[#171D19] hover:text-[#8A4938] transition-colors shadow-sm"
              aria-label="Previous facility"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                const nextIdx = (activePhoto.index + 1) % GALLERY_FACILITIES.length;
                setActivePhoto({ ...GALLERY_FACILITIES[nextIdx], index: nextIdx });
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-3 rounded-sm bg-white/90 border border-stone-200 text-[#171D19] hover:text-[#8A4938] transition-colors shadow-sm"
              aria-label="Next facility"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Image Preview */}
            <div className="relative h-[380px] sm:h-[500px] overflow-hidden bg-stone-900">
              <img
                src={activePhoto.image}
                alt={activePhoto.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Lightbox Caption & Counter */}
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A4938] block font-semibold">
                  Facility {activePhoto.index + 1} of {GALLERY_FACILITIES.length} · ASET College
                </span>
                <h3 className="font-serif text-2xl text-[#171D19] mt-1">
                  {activePhoto.name}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1 font-sans">
                  {activePhoto.desc}
                </p>
              </div>

              <span className="font-mono text-xs text-stone-400 shrink-0">
                Esc to Close · Arrows to Navigate
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
