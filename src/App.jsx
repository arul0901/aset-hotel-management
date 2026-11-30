import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import JsonLd from './components/JsonLd';
import CustomCursor3D from './components/CustomCursor3D';
import Navbar from './components/Navbar';
import { submitLead } from './utils/submitLead';
import Hero from './components/Hero';
import BrandMarquee from './components/BrandMarquee';
import StatsIntro from './components/StatsIntro';
import WhyList from './components/WhyList';
import ProgrammeExplorer from './components/ProgrammeExplorer';
import PinnedFacilities from './components/PinnedFacilities';
import NoireiRoomsSection from './components/NoireiRoomsSection';
import AudienceList from './components/AudienceList';
import GalleryLightbox from './components/GalleryLightbox';
import LearningExperiences from './components/LearningExperiences';
import CareerPath from './components/CareerPath';
import LifeAtAset from './components/LifeAtAset';
import AdmissionsBlock from './components/AdmissionsBlock';
import FaqAccordion from './components/FaqAccordion';
import RevealFooter from './components/RevealFooter';
import MobileCtaBar from './components/MobileCtaBar';
import CounsellingModal from './components/CounsellingModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState('');

  const handleOpenCounselling = (courseName = '') => {
    setSelectedCourseForModal(courseName);
    setModalOpen(true);
  };

  useEffect(() => {
    // Lenis smooth scrolling (respects prefers-reduced-motion)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 0.75,
      wheelMultiplier: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);

    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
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
      <Navbar onOpenCounselling={handleOpenCounselling} />

      {/* Main Page Content Flow */}
      <main>
        {/* 01. Cinematic Hero with 3D Tilt Card & SEO H1 */}
        <Hero onOpenCounselling={handleOpenCounselling} onSubmitLead={submitLead} />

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

        {/* 08. Infrastructure Gallery + Accessible Lightbox */}
        <GalleryLightbox />

        {/* 09. Learning Experiences (Items 07–09 + Site Links) */}
        <LearningExperiences />

        {/* 10. Career Journey (Start As, Grow Into, Other Paths) */}
        <CareerPath onOpenCounselling={handleOpenCounselling} />

        {/* 11. Life at ASET (Documented Experiences & Official Links) */}
        <LifeAtAset />

        {/* 12. Admissions Block (Chennai & Coimbatore Campuses + Counselling Form) */}
        <AdmissionsBlock preselectedCourse={selectedCourseForModal} onSubmitLead={submitLead} />

        {/* 13. FAQ Accordion (11 Verbatim FAQs with Live Search Filter) */}
        <FaqAccordion />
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
