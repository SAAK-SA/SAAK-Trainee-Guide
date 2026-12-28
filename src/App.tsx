import { useCallback, useState } from 'react';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { CHAPTERS } from '@/data/chapters';

import { TopBar } from '@/components/chrome/TopBar';
import { ReadingProgress } from '@/components/chrome/ReadingProgress';
import { ChapterRail } from '@/components/chrome/ChapterRail';
import { IndexDrawer } from '@/components/chrome/IndexDrawer';

import { Landing } from '@/components/landing/Landing';
import { Chapter01Welcome } from '@/components/chapters/Chapter01Welcome';
import { ChapterPlaceholder } from '@/components/chapters/ChapterPlaceholder';
import { Chapter06Completion } from '@/components/chapters/Chapter06Completion';

/**
 * Interactive redesign shell — editorial 3D handbook.
 *
 * Landing → six chapters → acknowledgement. Chapters 2-5 are placeholders
 * in Phase 2; chapter 1 (welcome/badge) and chapter 6 (completion +
 * acknowledgement form) are fully built so the end-to-end flow — reading,
 * navigating, submitting — can be reviewed before the rest is produced.
 */
function Page() {
  const [indexOpen, setIndexOpen] = useState(false);
  const closeIndex = useCallback(() => setIndexOpen(false), []);

  const jumpToFirstChapter = useCallback(() => {
    const el = document.getElementById('welcome');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const totalChapters = CHAPTERS.length;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-ground">
      <TopBar onOpenIndex={() => setIndexOpen(true)} />
      <ReadingProgress />
      <ChapterRail />
      <IndexDrawer open={indexOpen} onClose={closeIndex} />

      <main>
        <Landing
          onStart={jumpToFirstChapter}
          onOpenIndex={() => setIndexOpen(true)}
        />
        <Chapter01Welcome />
        {CHAPTERS.slice(1, -1).map((chapter) => (
          <ChapterPlaceholder
            key={chapter.id}
            chapter={chapter}
            totalChapters={totalChapters}
          />
        ))}
        <Chapter06Completion />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}
