import React, { useEffect, useRef } from 'react';

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/**
 * Scroll-scrubbed 3D "pop out of screen" wrapper.
 * Progress is directly driven by viewport scroll position (no CSS time transition),
 * so scrolling down pops cards forward, stopping freezes them in place,
 * and scrolling back up reverses them smoothly back into the screen.
 */
const ScrollPopOut = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.filter = 'none';
      return;
    }

    // Convert stagger hint into a subtle vertical scroll-offset so sibling cards wave in
    const staggerPx = Math.min(delay * 0.16, 72);
    let rafId = null;

    const applyProgress = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // 0 when card top enters bottom edge of screen; 1 when it reaches ~68% viewport height
      const startY = vh * 0.98 - staggerPx * 0.4;
      const endY = vh * 0.64 - staggerPx * 0.4;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      const p = clamp(raw, 0, 1);

      const translateY = (1 - p) * 52;
      const translateZ = (1 - p) * -140;
      const scale = 0.78 + p * 0.22;
      const blur = (1 - p) * 4;

      el.style.opacity = p.toFixed(3);
      el.style.transform =
        p >= 0.999
          ? 'none'
          : `perspective(1000px) translate3d(0, ${translateY.toFixed(2)}px, ${translateZ.toFixed(2)}px) scale(${scale.toFixed(4)})`;
      el.style.filter = p >= 0.999 ? 'none' : `blur(${blur.toFixed(2)}px)`;
    };

    const schedule = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(applyProgress);
    };

    // Set exact initial state immediately
    applyProgress();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [delay]);

  return (
    <div ref={ref} className={`pop-out-card ${className}`}>
      {children}
    </div>
  );
};

export default ScrollPopOut;
