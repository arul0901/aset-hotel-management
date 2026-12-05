import React, { useState, useEffect, useRef } from 'react';
import { CONTENT } from '../data/hotelManagement.content';
import { Menu, X, Phone, ChevronDown, ArrowUpRight, GraduationCap } from 'lucide-react';

export default function Navbar({ onOpenCounselling, currentPath = '/', onNavigate }) {
  const [inDarkHero, setInDarkHero] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deptDropdownOpen, setDeptDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const isLogistics = currentPath === '/logistics-shipping' || currentPath === '/logistics';

  const handleLinkClick = (e, href) => {
    if (href && href.startsWith('/') && onNavigate) {
      e.preventDefault();
      setDeptDropdownOpen(false);
      setMobileMenuOpen(false);
      onNavigate(href);
    }
  };

  useEffect(() => {
    // Track scroll state refs to avoid re-renders when values haven't changed
    let prevScrolled = false;
    let prevInDark = true;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const nowScrolled = window.scrollY > 24;
        const heroEl = document.getElementById('journey') || document.getElementById('logistics');
        const nowInDark = heroEl ? heroEl.getBoundingClientRect().bottom > 90 : false;

        if (nowScrolled !== prevScrolled) {
          prevScrolled = nowScrolled;
          setScrolled(nowScrolled);
        }
        if (nowInDark !== prevInDark) {
          prevInDark = nowInDark;
          setInDarkHero(nowInDark);
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPath]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDeptDropdownOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDeptDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-3.5 left-1/2 -translate-x-1/2 z-40 w-[min(1240px,calc(100%-24px))] rounded-full backdrop-blur-xl transition-all duration-300 ${
          inDarkHero
            ? scrolled
              ? 'bg-[#100e0c]/88 text-[#F3EFE6] border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.55)]'
              : 'bg-[#100e0c]/70 text-[#F3EFE6] border border-white/10 shadow-[0_8px_28px_rgba(0,0,0,0.35)]'
            : 'bg-white/92 text-[#171D19] border border-stone-200/90 shadow-[0_10px_32px_rgba(23,29,25,0.08)]'
        }`}
      >
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-2">
          {/* Brand Lockup */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-3 group shrink-0"
          >
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-300 ${
                inDarkHero
                  ? 'bg-white/5 border-white/15 group-hover:border-[#B99A6B]/60'
                  : 'bg-[#FAF8F5] border-stone-200 group-hover:border-[#B99A6B]'
              }`}
            >
              <img
                src={CONTENT.siteNav.emblem}
                alt="ASET College Crest"
                className="w-6 h-6 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="font-serif font-semibold text-xl tracking-[0.08em] leading-none">
                ASET
              </span>
              <span
                className={`hidden sm:block h-4 w-px ${
                  inDarkHero ? 'bg-white/15' : 'bg-stone-300'
                }`}
                aria-hidden="true"
              />
              <span
                className={`hidden sm:block text-[10px] font-mono uppercase tracking-[0.16em] leading-tight ${
                  inDarkHero ? 'text-[#B99A6B]' : 'text-[#8A4938]'
                }`}
              >
                {isLogistics ? 'Logistics & Shipping' : 'Hotel Management'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 text-[13px] font-sans font-medium"
          >
            {CONTENT.siteNav.links
              .filter((l) => l.name !== 'Contact')
              .map((link) => {
                if (link.subLinks) {
                  return (
                    <div
                      key={link.name}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setDeptDropdownOpen(true)}
                      onMouseLeave={() => setDeptDropdownOpen(false)}
                    >
                      <button
                        type="button"
                        onClick={() => setDeptDropdownOpen((o) => !o)}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                          inDarkHero
                            ? 'text-[#F3EFE6]/90 hover:text-white hover:bg-white/8'
                            : 'text-[#171D19]/85 hover:text-[#171D19] hover:bg-stone-100'
                        }`}
                        aria-expanded={deptDropdownOpen}
                      >
                        <span>{link.name}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            deptDropdownOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <div
                        className={`absolute top-full left-0 mt-2.5 w-72 rounded-2xl shadow-2xl p-2 border backdrop-blur-xl transition-all duration-200 ${
                          inDarkHero
                            ? 'bg-[#14110f]/95 border-white/12 text-[#F3EFE6]'
                            : 'bg-white/98 border-stone-200 text-[#171D19]'
                        } ${
                          deptDropdownOpen
                            ? 'opacity-100 visible translate-y-0'
                            : 'opacity-0 invisible translate-y-1.5'
                        }`}
                      >
                        <div
                          className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.18em] ${
                            inDarkHero ? 'text-[#B99A6B]' : 'text-[#8A4938]'
                          }`}
                        >
                          <GraduationCap className="w-3 h-3" />
                          <span>Academic Schools</span>
                        </div>
                        <div className="mt-1 space-y-0.5">
                          {link.subLinks.map((sub) => {
                            const isActiveSub =
                              (sub.href === '/' && !isLogistics) ||
                              (sub.href === '/logistics-shipping' && isLogistics);
                            return (
                              <a
                                key={sub.name}
                                href={sub.href}
                                onClick={(e) => {
                                  if (sub.href.startsWith('/')) {
                                    handleLinkClick(e, sub.href);
                                  } else {
                                    setDeptDropdownOpen(false);
                                  }
                                }}
                                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-sans transition-colors ${
                                  isActiveSub
                                    ? inDarkHero
                                      ? 'bg-[#d4142c]/15 text-white font-semibold'
                                      : 'bg-red-50 text-[#d4142c] font-semibold'
                                    : inDarkHero
                                      ? 'text-[#F3EFE6]/85 hover:bg-white/8 hover:text-white'
                                      : 'text-stone-700 hover:bg-stone-100 hover:text-[#171D19]'
                                }`}
                              >
                                <span>{sub.name}</span>
                                {isActiveSub && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4142c]" />
                                )}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                }

                const isActiveLink = link.href === '/logistics-shipping' && isLogistics;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`px-3 py-1.5 rounded-full transition-colors ${
                      isActiveLink
                        ? inDarkHero
                          ? 'bg-[#d4142c]/25 text-white font-semibold border border-[#d4142c]/50'
                          : 'bg-red-50 text-[#d4142c] font-semibold border border-red-200'
                        : inDarkHero
                          ? 'text-[#F3EFE6]/85 hover:text-white hover:bg-white/8'
                          : 'text-[#171D19]/85 hover:text-[#171D19] hover:bg-stone-100'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
          </nav>

          {/* Right Utility: Helpline + Primary CTA */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href={`tel:+91${CONTENT.siteNav.phones.chennai}`}
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] tracking-wide border transition-colors ${
                inDarkHero
                  ? 'border-white/12 bg-white/5 text-[#F3EFE6]/90 hover:border-[#B99A6B]/50 hover:text-white'
                  : 'border-stone-200 bg-[#FAF8F5] text-stone-700 hover:border-[#B99A6B] hover:text-[#171D19]'
              }`}
              aria-label="Call admissions helpline +91 91594 99973"
            >
              <Phone className="w-3 h-3 text-[#B99A6B]" />
              <span>+91 91594 99973</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenCounselling()}
              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#d4142c] hover:bg-[#b91125] text-white text-xs font-semibold tracking-wide transition-all shadow-[0_4px_14px_rgba(212,20,44,0.35)] hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className={`lg:hidden p-2 rounded-full border transition-colors ${
              inDarkHero
                ? 'border-white/15 bg-white/5 text-[#F3EFE6] hover:bg-white/10'
                : 'border-stone-200 bg-stone-50 text-[#171D19] hover:bg-stone-100'
            }`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <div
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-30 bg-[#0b0908]/98 backdrop-blur-xl text-[#F3EFE6] flex flex-col justify-between p-6 transition-all duration-300 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto visible' : 'opacity-0 pointer-events-none invisible'
        }`}
      >
        <div className="pt-20 overflow-y-auto space-y-5">
          <div className="text-[11px] font-mono text-[#B99A6B] uppercase tracking-[0.22em] font-semibold">
            ASET College · Navigation
          </div>
          <div className="flex flex-col space-y-2.5">
            {CONTENT.siteNav.links.map((link) => (
              <div key={link.name}>
                {link.subLinks ? (
                  <div className="space-y-2 py-2 border-y border-white/10">
                    <span className="text-[11px] font-mono text-stone-400 uppercase tracking-widest block">
                      Departments
                    </span>
                    <div className="pl-3 space-y-1.5 border-l-2 border-[#d4142c]">
                      {link.subLinks.map((sub) => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          onClick={(e) => {
                            if (sub.href.startsWith('/')) {
                              handleLinkClick(e, sub.href);
                            } else {
                              setMobileMenuOpen(false);
                            }
                          }}
                          className="block text-base font-serif text-[#F3EFE6]/90 hover:text-[#B99A6B] py-0.5"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith('/')) {
                        handleLinkClick(e, link.href);
                      } else {
                        setMobileMenuOpen(false);
                      }
                    }}
                    className="text-2xl font-serif text-[#F3EFE6] hover:text-[#B99A6B] transition-colors block py-1"
                  >
                    {link.name}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="pt-5 border-t border-white/15 space-y-3">
          <div className="grid grid-cols-2 gap-2 text-xs font-mono text-stone-300">
            <a
              href={`tel:+91${CONTENT.siteNav.phones.chennai}`}
              className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-center hover:border-[#B99A6B]"
            >
              Chennai: 91594 99973
            </a>
            <a
              href={`tel:+91${CONTENT.siteNav.phones.coimbatore}`}
              className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-center hover:border-[#B99A6B]"
            >
              Coimbatore: 91594 99975
            </a>
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCounselling();
            }}
            className="w-full py-3.5 bg-[#d4142c] hover:bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest font-semibold rounded-full transition-colors text-center"
          >
            Get Free Counselling
          </button>
        </div>
      </div>
    </>
  );
}
