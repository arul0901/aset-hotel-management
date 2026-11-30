import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor3D() {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hasFinePointer || isTouch || prefersReducedMotion) return;

    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    let isVisible = false;
    let isInteractive = false;

    const setRingX = gsap.quickTo(ring, 'x', { duration: 0.14, ease: 'power3.out' });
    const setRingY = gsap.quickTo(ring, 'y', { duration: 0.14, ease: 'power3.out' });

    const showCursor = () => {
      if (isVisible) return;
      isVisible = true;
      gsap.set([dot, ring], { opacity: 1 });
    };

    const hideCursor = () => {
      if (!isVisible) return;
      isVisible = false;
      gsap.set([dot, ring], { opacity: 0 });
    };

    const handleMouseMove = (e) => {
      showCursor();
      // Instant 1:1 tracking for the inner dot to eliminate tracking delay
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%) scale(${isInteractive ? 0.55 : 1})`;
      setRingX(e.clientX);
      setRingY(e.clientY);
    };

    const interactiveSel = 'button, a, input, select, textarea, [role="button"], [tabindex="0"]';

    const handleMouseOver = (e) => {
      if (!(e.target instanceof Element)) return;
      const match = e.target.closest(interactiveSel);
      if (match && !isInteractive) {
        isInteractive = true;
        gsap.to(ring, {
          scale: 1.65,
          borderColor: '#C5A572',
          backgroundColor: 'rgba(197, 165, 114, 0.12)',
          duration: 0.2,
          overwrite: 'auto',
        });
      }
    };

    const handleMouseOut = (e) => {
      if (!(e.target instanceof Element)) return;
      const leavingInteractive = e.target.closest(interactiveSel);
      if (!leavingInteractive) return;
      const related = e.relatedTarget instanceof Element ? e.relatedTarget.closest(interactiveSel) : null;
      if (!related && isInteractive) {
        isInteractive = false;
        gsap.to(ring, {
          scale: 1,
          borderColor: '#B99A6B',
          backgroundColor: 'transparent',
          duration: 0.2,
          overwrite: 'auto',
        });
      }
    };

    // Disable custom cursor immediately if touch input is detected on hybrid devices
    const handleTouchStart = () => {
      root.classList.remove('has-custom-cursor');
      hideCursor();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', hideCursor);
    document.addEventListener('mouseenter', showCursor);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('touchstart', handleTouchStart, { passive: true, once: true });

    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', hideCursor);
      document.removeEventListener('mouseenter', showCursor);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('touchstart', handleTouchStart);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorDotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-2 h-2 bg-[#8A4938] rounded-full pointer-events-none z-[9999] opacity-0 will-change-transform hidden md:block"
      />
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-8 h-8 border border-[#B99A6B] rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 opacity-0 will-change-transform hidden md:block"
      />
    </>
  );
}
