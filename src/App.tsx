import { useCallback, useEffect, useState } from 'react';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { ActiveChapterProvider } from '@/components/chrome/ActiveChapterContext';
import { useSmoothScroll } from '@/lib/useSmoothScroll';

import { TopBar } from '@/components/chrome/TopBar';
import { ReadingProgress } from '@/components/chrome/ReadingProgress';
import { ChapterRail } from '@/components/chrome/ChapterRail';
import { IndexDrawer } from '@/components/chrome/IndexDrawer';

import { Landing } from '@/components/landing/Landing';
import { Chapter01Welcome } from '@/components/chapters/Chapter01Welcome';
import { Chapter02Journey } from '@/components/chapters/Chapter02Journey';
import { Chapter03Environment } from '@/components/chapters/Chapter03Environment';
import { Chapter04Safety } from '@/components/chapters/Chapter04Safety';
import { Chapter05Management } from '@/components/chapters/Chapter05Management';
import { Chapter06Completion } from '@/components/chapters/Chapter06Completion';

/**
 * Interactive redesign shell.
 *
 * Landing → six native HTML chapters → acknowledgement. Hero visuals
 * are Three.js canvases wrapped in HeroSlot; each points to its own
 * GLB in public/models/. Until a GLB lands, the slot renders a clearly-
 * marked empty state — never a cropped image or CSS substitute.
 *
 * ActiveChapterProvider is the single source of truth for which chapter
 * is in view; the right-edge rail, the "N / 6" counter, the progress
 * bar AND the chrome tone (navy chapter 03 flips to dark) all read
 * from it.
 */
/**
 * Reads the actual surface tone directly under the fixed chrome by
 * sampling the element at the nav strip and walking up to the nearest
 * [data-nav-tone]. This keeps the logo + rail legible whether the band
 * under the bar is a dark plate or a light one, as the reader scrolls.
 */
function useToneUnderNav(): 'light' | 'dark' {
  const [tone, setTone] = useState<'light' | 'dark'>('dark'); // landing starts dark
  useEffect(() => {
    let frame = 0;
    const sample = () => {
      frame = 0;
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 64;
      const x = window.innerWidth / 2;
      // Sample just BELOW the fixed chrome so we read the band under the
      // bar, not the bar itself (which would always be returned otherwise).
      const y = navH + 12;
      let el = document.elementFromPoint(x, y) as HTMLElement | null;
      let next: 'light' | 'dark' = 'light';
      while (el) {
        const t = el.dataset?.navTone;
        if (t === 'dark' || t === 'light') { next = t; break; }
        el = el.parentElement;
      }
      setTone((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(sample); };
    sample();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return tone;
}

function Chrome({ onOpenIndex }: { onOpenIndex: () => void }) {
  const tone = useToneUnderNav();
  return (
    <>
      <TopBar onOpenIndex={onOpenIndex} tone={tone} />
      <ReadingProgress tone={tone} />
      <ChapterRail tone={tone} />
    </>
  );
}

function Page() {
  useSmoothScroll();
  const [indexOpen, setIndexOpen] = useState(false);
  const closeIndex = useCallback(() => setIndexOpen(false), []);

  const jumpTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-ground">
      <Chrome onOpenIndex={() => setIndexOpen(true)} />
      <IndexDrawer open={indexOpen} onClose={closeIndex} />

      <main>
        <Landing
          onStart={() => jumpTo('welcome')}
          onOpenIndex={() => setIndexOpen(true)}
        />
        <Chapter01Welcome />
        <Chapter02Journey />
        <Chapter03Environment />
        <Chapter04Safety />
        <Chapter05Management />
        <Chapter06Completion />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ActiveChapterProvider>
        <Page />
      </ActiveChapterProvider>
    </LanguageProvider>
  );
}
