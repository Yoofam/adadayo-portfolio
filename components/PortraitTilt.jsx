'use client';

import { useEffect, useRef } from 'react';

/**
 * Gentle pointer tilt + scroll parallax for the hero portrait.
 * Pointer tilt is skipped on touch devices; all motion is skipped
 * when the user prefers reduced motion.
 */
export default function PortraitTilt({ children }) {
  const parallaxRef = useRef(null);
  const tiltRef = useRef(null);

  useEffect(() => {
    const parallax = parallaxRef.current;
    const tilt = tiltRef.current;
    if (!parallax || !tilt) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = parallax.getBoundingClientRect();
        const distance = window.innerHeight / 2 - (rect.top + rect.height / 2);
        parallax.style.transform = `translate3d(0, ${distance * 0.012}px, 0)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) {
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', onScroll);
      };
    }

    const onMove = (event) => {
      const rect = tilt.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      tilt.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
    };

    const onLeave = () => {
      tilt.style.transform = '';
    };

    tilt.addEventListener('pointermove', onMove);
    tilt.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      tilt.removeEventListener('pointermove', onMove);
      tilt.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={parallaxRef} className="will-change-transform">
      <div
        ref={tiltRef}
        className="transition-transform duration-500 ease-out will-change-transform"
      >
        {children}
      </div>
    </div>
  );
}
