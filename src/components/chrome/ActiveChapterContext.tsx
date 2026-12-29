import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CHAPTERS } from '@/data/chapters';

interface ActiveChapterState {
  /** Index 1..6 of the chapter whose middle is closest to the viewport midline. */
  activeIndex: number;
  /** Id of the active chapter, or 'landing' when above chapter 01. */
  activeId: string;
  /** Fraction 0..1 of total document scrolled. */
  progress: number;
}

const Ctx = createContext<ActiveChapterState>({
  activeIndex: 1,
  activeId: CHAPTERS[0].id,
  progress: 0,
});

/**
 * ActiveChapterProvider — single source of truth for "which chapter are
 * we in?" shared by the right-edge rail, the bottom progress bar, and
 * any other chrome element that wants to light up with the current
 * chapter. Uses the viewport midline (50% of innerHeight) as the test
 * point: whichever chapter section contains that point is active. If
 * nothing yet (above all chapters), we stay on chapter 01 so the rail
 * never blinks.
 */
export function ActiveChapterProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ActiveChapterState>(() => ({
    activeIndex: 1,
    activeId: CHAPTERS[0].id,
    progress: 0,
  }));

  const tick = useCallback(() => {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
    const midY = scrollY + window.innerHeight * 0.5;

    let activeId = CHAPTERS[0].id;
    let activeIndex = 1;
    for (let i = 0; i < CHAPTERS.length; i += 1) {
      const el = document.getElementById(CHAPTERS[i].id);
      if (!el) continue;
      const top = el.offsetTop;
      const bottom = top + el.offsetHeight;
      if (midY >= top && midY < bottom) {
        activeId = CHAPTERS[i].id;
        activeIndex = i + 1;
        break;
      }
      // If midline is past the last chapter, pin to the last one.
      if (midY >= bottom && i === CHAPTERS.length - 1) {
        activeId = CHAPTERS[i].id;
        activeIndex = i + 1;
      }
    }

    setState((prev) =>
      prev.activeIndex === activeIndex && prev.activeId === activeId && Math.abs(prev.progress - progress) < 0.001
        ? prev
        : { activeIndex, activeId, progress },
    );
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        tick();
        frame = 0;
      });
    };
    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [tick]);

  const value = useMemo(() => state, [state]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useActiveChapter(): ActiveChapterState {
  return useContext(Ctx);
}
