import { useLanguage } from '@/i18n/LanguageContext';
import { REDESIGN_UI } from '@/data/chapters';
import { cn } from '@/lib/cn';
import { useActiveChapter } from './ActiveChapterContext';

/**
 * Reading progress — thin hairline pinned to the BOTTOM of the viewport,
 * with the active chapter number on the inline-start side. Both the
 * number and the bar read from the shared ActiveChapterContext, so they
 * cannot disagree with the right-edge rail.
 */
export function ReadingProgress({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const { t, isRTL } = useLanguage();
  const { activeIndex, progress } = useActiveChapter();
  const totalChapters = 6;
  const isDark = tone === 'dark';

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-6 px-gutter pb-5 pt-2"
      role="progressbar"
      aria-label={t(REDESIGN_UI.readingProgress)}
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span
        className={cn(
          'font-mono text-label uppercase tracking-[0.18em]',
          isDark ? 'text-ground/75' : 'text-navy-900/60',
          isRTL ? 'order-2' : 'order-1',
        )}
        dir="ltr"
      >
        {activeIndex} / {totalChapters}
      </span>
      <div
        className={cn(
          'h-px flex-1 origin-left',
          isDark ? 'bg-white/15' : 'bg-navy-900/10',
          isRTL ? 'order-1' : 'order-2',
        )}
      >
        <div
          className="h-full origin-left bg-green transition-[transform] duration-100 ease-linear"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </div>
  );
}
