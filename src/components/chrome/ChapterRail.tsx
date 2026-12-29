import { cn } from '@/lib/cn';
import { CHAPTERS } from '@/data/chapters';
import { useLanguage } from '@/i18n/LanguageContext';
import { useActiveChapter } from './ActiveChapterContext';

interface ChapterRailProps {
  /** Dark mode for contrast on the navy environment chapter. */
  tone?: 'light' | 'dark';
}

/**
 * Right-edge (RTL: left-edge) chapter navigator.
 *
 * Big "01" "02" numeric labels stacked vertically. The active chapter is
 * filled green; it comes from the shared ActiveChapterContext so the
 * rail, the bottom "N / 6" counter and the progress bar always point at
 * the same chapter.
 */
export function ChapterRail({ tone = 'light' }: ChapterRailProps) {
  const { isRTL } = useLanguage();
  const { activeId } = useActiveChapter();
  const isDark = tone === 'dark';

  return (
    <nav
      aria-label="Chapters"
      className={cn(
        'fixed top-1/2 z-30 hidden -translate-y-1/2 lg:block',
        isRTL ? 'left-8' : 'right-8',
      )}
    >
      <ol className="m-0 flex list-none flex-col items-center gap-5 p-0">
        {CHAPTERS.map((c) => {
          const active = c.id === activeId;
          return (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                aria-current={active ? 'true' : undefined}
                title={c.titleAr}
                className={cn(
                  'group flex h-10 w-10 items-center justify-center rounded-full border font-mono text-[13px] font-semibold transition-all duration-base',
                  active
                    ? isDark
                      ? 'border-green bg-green text-navy-900'
                      : 'border-green bg-green text-ground'
                    : isDark
                      ? 'border-white/25 text-white/70 hover:border-white hover:text-white'
                      : 'border-navy-900/20 text-navy-900/50 hover:border-navy-900 hover:text-navy-900',
                )}
              >
                {c.index}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
