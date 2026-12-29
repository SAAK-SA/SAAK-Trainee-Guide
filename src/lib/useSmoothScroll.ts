import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Site-wide smooth scrolling via Lenis.
 *
 * Mounts a single Lenis instance on first render and drives it via rAF.
 * Respects the user's reduced-motion preference — when prefers-reduced-
 * motion is on, we skip the custom scroller entirely and let the
 * browser's native scroll take over, which is what the system
 * expects.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}
