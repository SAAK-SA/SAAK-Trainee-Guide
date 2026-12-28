import { useLanguage } from '@/i18n/LanguageContext';
import { REDESIGN_UI, type ChapterMeta } from '@/data/chapters';
import { ArrowRight, ArrowLeft } from 'lucide-react';

/**
 * Placeholder chapter plate used for chapters that haven't been built
 * out yet. Clearly labelled so the preview doesn't pretend the scene
 * already exists.
 *
 * Shows the chapter number, bilingual title, description, intended 3D
 * hero, and a thin ruled frame — all consistent with the editorial
 * rhythm of built chapters so the preview reads as one experience.
 */
export function ChapterPlaceholder({
  chapter,
  totalChapters,
}: {
  chapter: ChapterMeta;
  totalChapters: number;
}) {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const toneClass =
    chapter.tone === 'navy'
      ? 'bg-navy-900 text-ground on-dark'
      : chapter.tone === 'ice'
        ? 'bg-ground-200 text-navy-900'
        : 'bg-ground text-navy-900';

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className={`relative w-full ${toneClass}`}
    >
      <div className="shell py-[var(--space-chapter)]">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="chapter-tag">
              {t({ en: `CHAPTER ${chapter.index}`, ar: `الفصل ${chapter.index}` })}
            </p>
            <h2
              id={`${chapter.id}-title`}
              className={
                chapter.tone === 'navy'
                  ? 'mt-4 text-display text-ground'
                  : 'mt-4 text-display text-navy-900'
              }
            >
              {t({ en: chapter.titleEn, ar: chapter.titleAr })}
            </h2>
          </div>
          <span className="chapter-tag hidden md:block" aria-hidden="true" dir="ltr">
            {chapter.index} / {String(totalChapters).padStart(2, '0')}
          </span>
        </div>

        <span className="hair mt-10" />

        <p
          className={
            chapter.tone === 'navy'
              ? 'mt-10 max-w-reading text-lead text-ground/70'
              : 'mt-10 max-w-reading text-lead text-navy-900/70'
          }
        >
          {t({ en: chapter.descEn, ar: chapter.descAr })}
        </p>

        {/* Placeholder slot for the forthcoming 3D hero */}
        <figure
          className={
            chapter.tone === 'navy'
              ? 'mt-14 flex aspect-[16/9] w-full items-center justify-center border border-dashed border-ground/25 bg-ground/5'
              : 'mt-14 flex aspect-[16/9] w-full items-center justify-center border border-dashed border-navy-900/15 bg-navy-900/[0.02]'
          }
          aria-hidden="true"
        >
          <div className="text-center">
            <p className="chapter-tag">
              {t({
                en: `3D HERO — ${chapter.hero}`,
                ar: `مشهد ثلاثي الأبعاد — ${chapter.hero}`,
              })}
            </p>
            <p
              className={
                chapter.tone === 'navy'
                  ? 'mt-3 text-small text-ground/55'
                  : 'mt-3 text-small text-navy-900/50'
              }
            >
              {t(REDESIGN_UI.placeholderNote)}
            </p>
          </div>
        </figure>

        <div className="mt-12 flex items-center gap-3">
          <button
            type="button"
            disabled
            className={
              chapter.tone === 'navy'
                ? 'inline-flex cursor-not-allowed items-center gap-3 rounded-pill border border-ground/25 px-6 py-3 text-small font-semibold text-ground/55'
                : 'inline-flex cursor-not-allowed items-center gap-3 rounded-pill border border-navy-900/15 px-6 py-3 text-small font-semibold text-navy-900/40'
            }
            title={t({
              en: 'Coming in the next build',
              ar: 'قريبًا في الإصدار القادم',
            })}
          >
            {t(REDESIGN_UI.exploreChapter)}
            <ArrowIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
