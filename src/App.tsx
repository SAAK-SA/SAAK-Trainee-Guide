import { useCallback, useState } from 'react';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { ActiveChapterProvider, useActiveChapter } from '@/components/chrome/ActiveChapterContext';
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
function Chrome({ onOpenIndex }: { onOpenIndex: () => void }) {
  const { activeId } = useActiveChapter();
  const tone: 'light' | 'dark' = activeId === 'environment' ? 'dark' : 'light';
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
