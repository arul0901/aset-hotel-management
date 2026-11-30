import React, { useState, useEffect } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

export default function Navbar({ onOpenCounselling }) {
  const [inDarkHero, setInDarkHero] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deptDropdownOpen, setDeptDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const journeyEl = document.getElementById('journey');
      if (!journeyEl) {
        setInDarkHero(false);
        return;
      }
      const rect = journeyEl.getBoundingClientRect();
      // Keep dark frosted glass header while #journey is behind the header bar
      setInDarkHero(rect.bottom > 90);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-3.5 left-1/2 -translate-x-1/2 z-40 w-[min(1240px,calc(100%-28px))] flex items-center gap-4 sm:gap-5 px-4 sm:px-5 py-2.5 rounded-full backdrop-blur-md transition-all duration-300 ${
          inDarkHero
            ? 'bg-[#12100f]/80 text-[#F3EFE6] border border-white/10 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'bg-white/95 text-[#111827] border border-stone-200/90 shadow-lg'
        }`}
      >
        {/* Brand Logo & Wordmark */}
        <a href="/" className="flex items-center gap-2.5 group shrink-0">
          <img
            src={CONTENT.siteNav.emblem}
            alt="ASET College Crest"
            className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-serif font-semibold text-lg tracking-[0.06em] leading-none">
            ASET
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-5 ml-2 text-[13px] font-sans opacity-90">
          {CONTENT.siteNav.links
            .filter((l) => l.name !== 'Contact')
            .map((link) => {
              if (link.subLinks) {
                return (
                  <div
                    key={link.name}
                    className="relative py-1"
                    onMouseEnter={() => setDeptDropdownOpen(true)}
                    onMouseLeave={() => setDeptDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDeptDropdownOpen((o) => !o)}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') setDeptDropdownOpen(false);
                      }}
                      className="flex items-center gap-1 hover:text-[#d4142c] transition-colors focus:outline-none cursor-pointer"
                      aria-expanded={deptDropdownOpen}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>

                    <div
                      className={`absolute top-full left-0 mt-2 w-64 rounded-xl shadow-2xl py-2 border transition-all duration-200 ${
                        inDarkHero
                          ? 'bg-[#171412]/95 border-white/10 text-[#F3EFE6]'
                          : 'bg-white border-stone-200 text-[#111827]'
                      } ${
                        deptDropdownOpen
                          ? 'opacity-100 visible translate-y-0'
                          : 'opacity-0 invisible translate-y-1'
                      }`}
                    >
                      {link.subLinks.map((sub) => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          className="block px-4 py-2 text-xs font-mono hover:bg-[#d4142c]/15 hover:text-[#d4142c] transition-colors"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-[#d4142c] transition-colors py-1"
                >
                  {link.name}
                </a>
              );
            })}
        </nav>

        <span className="flex-1" />

        {/* Right Action Pill + Phone */}
        <div className="hidden sm:flex items-center gap-3.5 shrink-0 text-[13px]">
          <button
            type="button"
            onClick={() => onOpenCounselling()}
            className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#d4142c] to-[#DC2626] hover:from-[#b91c1c] hover:to-[#D97706] text-white font-semibold transition-all shadow-sm cursor-pointer"
          >
            Contact
          </button>

          <a
            href={`tel:+91${CONTENT.siteNav.phones.chennai}`}
            className="font-mono text-xs font-medium hover:text-[#D4AF37] transition-colors flex items-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>+91 91594 99973</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-1.5 hover:text-[#d4142c] transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      <div
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-30 bg-[#0b0908] text-[#F3EFE6] flex flex-col justify-between p-6 transition-all duration-300 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto visible' : 'opacity-0 pointer-events-none invisible'
        }`}
      >
        <div className="pt-20 overflow-y-auto">
          <div className="text-xs font-mono text-[#D4AF37] uppercase tracking-widest mb-4 font-semibold">
            ASET Navigation
          </div>
          <div className="flex flex-col space-y-3">
            {CONTENT.siteNav.links.map((link) => (
              <div key={link.name}>
                {link.subLinks ? (
                  <div className="space-y-2 py-1">
                    <span className="text-xs font-mono text-stone-400 uppercase block font-semibold">
                      Departments
                    </span>
                    <div className="pl-3 space-y-1.5 border-l-2 border-[#d4142c]">
                      {link.subLinks.map((sub) => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-base font-serif text-[#F3EFE6] hover:text-[#D4AF37]"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xl font-serif text-[#F3EFE6] hover:text-[#D4AF37] transition-colors block py-1"
                  >
                    {link.name}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-stone-300">
            <span>Chennai: 91594 99973</span>
            <span>Coimbatore: 91594 99975</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCounselling();
            }}
            className="w-full py-3 bg-[#d4142c] hover:bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-wider font-semibold rounded-full transition-colors text-center"
          >
            Get Free Counselling
          </button>
        </div>
      </div>
    </>
  );
}
