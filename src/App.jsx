import React, { useState, useEffect, Suspense, lazy } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import JsonLd from './components/JsonLd';
import CustomCursor3D from './components/CustomCursor3D';
import Navbar from './components/Navbar';
import { submitLead } from './utils/submitLead';
import Hero from './components/hotel-management';
import BrandMarquee from './components/BrandMarquee';
import StatsIntro from './components/StatsIntro';
import WhyList from './components/WhyList';
import ProgrammeExplorer from './components/ProgrammeExplorer';
import PinnedFacilities from './components/PinnedFacilities';
import NoireiRoomsSection from './components/NoireiRoomsSection';
import AudienceList from './components/AudienceList';
import CareerPath from './components/CareerPath';
import AdmissionsBlock from './components/AdmissionsBlock';
import FaqAccordion from './components/FaqAccordion';
import RevealFooter from './components/RevealFooter';
import MobileCtaBar from './components/MobileCtaBar';
import CounsellingModal from './components/CounsellingModal';

const Logistics = lazy(() => import('./pages/Logistics'));

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState('');
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname || '/');

  const isLogisticsPage = currentPath === '/logistics-shipping' || currentPath === '/logistics';

  const navigate = (path) => {
    const targetPath = path || '/';
    if (targetPath === currentPath) {
      if (window.__lenis) {
        window.__lenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    window.history.pushState({}, '', targetPath);
    setCurrentPath(targetPath);
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleOpenCounselling = (courseName = '') => {
    setSelectedCourseForModal(courseName);
    setModalOpen(true);
  };

  useEffect(() => {
    // Lenis smooth scrolling (respects prefers-reduced-motion)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      autoResize: true,
    });

    // Expose Lenis globally so components can use lenis.scrollTo() instead of window.scrollTo
    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);

    gsap.ticker.lagSmoothing(0);

    // Global smooth anchor link handling via Lenis
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      try {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          lenis.scrollTo(targetEl, { offset: -24, duration: 1.2 });
        }
      } catch {
        // Invalid selector, let default action proceed
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0908] text-[#171D19] selection:bg-[#B99A6B] selection:text-white relative font-sans">
      {/* 3D Custom Interactive Cursor */}
      <CustomCursor3D />

      {/* Schema.org Structured Data */}
      <JsonLd />

      {/* Site-wide Navigation Header */}
      <Navbar
        onOpenCounselling={handleOpenCounselling}
        currentPath={currentPath}
        onNavigate={navigate}
      />

      {/* Main Page Content Flow */}
      <main>
        {isLogisticsPage ? (
          <div key="logistics-shipping">
            <Suspense
              fallback={
                <div className="min-h-screen bg-[#12080a] flex items-center justify-center text-[#F3EFE6] font-mono text-xs uppercase tracking-widest">
                  Loading School of Logistics &amp; Shipping...
                </div>
              }
            >
              <Logistics onOpenAdmissions={() => handleOpenCounselling('BBA Shipping & Logistics')} />
            </Suspense>
          </div>
        ) : (
          <div key="hotel-management">
            {/* 01. Video hero */}
            <Hero onOpenCounselling={handleOpenCounselling} />

            {/* 02. Neutral Brand Marquee with Disclaimer Footnote */}
            <BrandMarquee />

            {/* 03. Stats + Learn It. Live It. Love It. Intro */}
            <StatsIntro />

            {/* 04. Why ASET: 14 Interactive Items with 3D Showcase */}
            <WhyList onOpenCounselling={handleOpenCounselling} />

            {/* 05. Programmes Explorer (4 Programmes with direct links) */}
            <ProgrammeExplorer onOpenCounselling={handleOpenCounselling} />

            {/* 06. Signature GSAP Practical Learning (3D Facilities Stage) */}
            <PinnedFacilities />

            {/* 06.5 Noirei Reference: Rooms, Suites & Luxury Villas (Pinned Horizontal Track) */}
            <NoireiRoomsSection onOpenCounselling={handleOpenCounselling} />

            {/* 07. Who Is This Course For? (8 Statements in 3 Clusters) */}
            <AudienceList />

            {/* 10. Career Journey (Start As, Grow Into, Other Paths) */}
            <CareerPath onOpenCounselling={handleOpenCounselling} />

            {/* 11. Admissions Block (Chennai & Coimbatore Campuses + Counselling Form) */}
            <AdmissionsBlock preselectedCourse={selectedCourseForModal} onSubmitLead={submitLead} />

            {/* 13. FAQ Accordion (11 Verbatim FAQs with Live Search Filter) */}
            <FaqAccordion />
          </div>
        )}
      </main>

      {/* 14. Reveal Footer with QuantumX Credit & Sitemap */}
      <RevealFooter onOpenCounselling={handleOpenCounselling} />

      {/* Mobile Sticky Bottom Action Bar */}
      <MobileCtaBar onOpenCounselling={handleOpenCounselling} />

      {/* Global Counselling Modal */}
      <CounsellingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultCourse={selectedCourseForModal}
        onSubmitLead={submitLead}
      />
    </div>
  );
}
