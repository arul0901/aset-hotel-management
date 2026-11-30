import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor3D() {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);

  useEffect(() => {
    // Only enable on fine pointer desktop devices with no reduced motion
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) return;

    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    const setDotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power2.out' });
    const setDotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power2.out' });
    const setRingX = gsap.quickTo(ring, 'x', { duration: 0.25, ease: 'power3.out' });
    const setRingY = gsap.quickTo(ring, 'y', { duration: 0.25, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      setDotX(e.clientX);
      setDotY(e.clientY);
      setRingX(e.clientX);
      setRingY(e.clientY);
    };

    const handleMouseEnterInteractive = () => {
      gsap.to(ring, { scale: 1.8, borderColor: '#8A4938', backgroundColor: 'rgba(138, 73, 56, 0.08)', duration: 0.25 });
      gsap.to(dot, { scale: 0.5, duration: 0.25 });
    };

    const handleMouseLeaveInteractive = () => {
      gsap.to(ring, { scale: 1, borderColor: '#B99A6B', backgroundColor: 'transparent', duration: 0.25 });
      gsap.to(dot, { scale: 1, duration: 0.25 });
    };

    window.addEventListener('mousemove', handleMouseMove);

    const interactiveSel = 'button, a, input, select, [role="button"], [tabindex="0"]';
    const handleMouseOver = (e) => {
      if (e.target instanceof Element && e.target.closest(interactiveSel)) {
        handleMouseEnterInteractive();
      }
    };
    const handleMouseOut = (e) => {
      if (e.target instanceof Element && e.target.closest(interactiveSel)) {
        handleMouseLeaveInteractive();
      }
    };
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-[#8A4938] rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block"
      />
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 w-8 h-8 border border-[#B99A6B] rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 hidden md:block"
      />
    </>
  );
}
