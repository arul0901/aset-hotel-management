import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Custom GSAP 3D Tilt Hook for interactive perspective effects
 * @param {Object} options Configuration options
 * @param {number} options.maxTilt Maximum degrees of tilt (default 12)
 * @param {number} options.perspective CSS perspective in px (default 1000)
 * @param {number} options.scale Hover scale (default 1.02)
 * @param {boolean} options.glare Enable dynamic reflection sheen (default true)
 */
export function useTilt3D(options = {}) {
  const {
    maxTilt = 10,
    perspective = 1000,
    scale = 1.02,
    glare = true
  } = options;

  const elementRef = useRef(null);
  const glareRef = useRef(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Skip on touch devices or reduced motion
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) return;

    // Setup GSAP quickTo setters for 60fps responsiveness
    const setRotateX = gsap.quickTo(el, 'rotateX', { duration: 0.35, ease: 'power2.out' });
    const setRotateY = gsap.quickTo(el, 'rotateY', { duration: 0.35, ease: 'power2.out' });
    const setScale = gsap.quickTo(el, 'scale', { duration: 0.35, ease: 'power2.out' });

    gsap.set(el, {
      transformPerspective: perspective,
      transformStyle: 'preserve-3d'
    });

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const clientX = e.clientX;
      const clientY = e.clientY;

      const px = (clientX - rect.left) / rect.width; // 0 to 1
      const py = (clientY - rect.top) / rect.height; // 0 to 1

      // Calculate tilt angles (-maxTilt to +maxTilt)
      const tiltX = (0.5 - py) * maxTilt * 2;
      const tiltY = (px - 0.5) * maxTilt * 2;

      setRotateX(tiltX);
      setRotateY(tiltY);
      setScale(scale);

      // Move sheen glare highlight if element provided
      if (glare && glareRef.current) {
        gsap.to(glareRef.current, {
          xPercent: (px - 0.5) * 80,
          yPercent: (py - 0.5) * 80,
          opacity: 0.85,
          duration: 0.2
        });
      }
    };

    const handleMouseLeave = () => {
      setRotateX(0);
      setRotateY(0);
      setScale(1);

      if (glare && glareRef.current) {
        gsap.to(glareRef.current, {
          opacity: 0,
          duration: 0.4
        });
      }
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
      gsap.set(el, { clearProps: 'rotateX,rotateY,scale,transformPerspective,transformStyle' });
    };
  }, [maxTilt, perspective, scale, glare]);

  return { elementRef, glareRef };
}
