import React, { useEffect, useRef } from 'react';

/**
 * ScrollProgressBar — thin gradient bar fixed at the very top.
 * Direct DOM scaleX manipulation via passive scroll & RAF for 60fps zero-rerender performance.
 */
const ScrollProgressBar = () => {
  const barRef = useRef(null);
  const rafIdRef = useRef(null);

  useEffect(() => {
    const updateScroll = () => {
      if (rafIdRef.current) return;

      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        if (!barRef.current) return;

        const currentScrollY = window.scrollY || document.documentElement.scrollTop || 0;
        const totalHeight = (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight;
        
        if (totalHeight > 0) {
          const progress = Math.min(Math.max(currentScrollY / totalHeight, 0), 1);
          barRef.current.style.transform = `scaleX(${progress})`;
        }
      });
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener('scroll', updateScroll);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-full z-[1001] pointer-events-none"
      style={{ height: '2.5px' }}
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full scroll-progress-bar origin-left will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};

export default React.memo(ScrollProgressBar);
