import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';
import { CHAPTERS } from '@/data/chapters';
import { useLanguage } from '@/i18n/LanguageContext';

/**
 * Persistent chapter navigator — a vertical stack of chapter dots pinned
 * to the end of the viewport (left in RTL, right in LTR). Highlights the
 * chapter whose anchor is currently nearest the top. Hidden on phone.
 */
export function ChapterRail() {
  const { t, isRTL } = useLanguage();
  const [activeId, setActiveId] = useState(CHAPTERS[0].id);

  useEffect(() => {
    const ids = CHAPTERS.map((c) => c.id);
    const observer = new IntersectionObserver(
      (entries) => {
        // Prefer the chapter closest to the top of the viewport.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5, 0.75, 1] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Chapters"
      className={cn(
        'fixed top-1/2 z-30 hidden -translate-y-1/2 lg:block',
        isRTL ? 'left-6' : 'right-6',
      )}
    >
      <ol className="m-0 flex list-none flex-col gap-3 p-0">
        {CHAPTERS.map((c) => {
          const active = c.id === activeId;
          return (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className={cn(
                  'group flex items-center gap-3 rounded-pill py-1.5 transition-colors',
                  isRTL ? 'flex-row-reverse' : '',
                )}
                aria-current={active ? 'true' : undefined}
                title={`${c.index} — ${isRTL ? c.titleAr : c.titleEn}`}
              >
                <span
                  className={cn(
                    'chapter-tag transition-opacity duration-base',
                    active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
                  )}
                >
                  {c.index} · {t({ en: c.titleEn, ar: c.titleAr })}
                </span>
                <span
                  className={cn(
                    'inline-block rounded-pill transition-[height,background] duration-base ease-editorial',
                    active ? 'h-8 w-0.5 bg-green' : 'h-2 w-0.5 bg-navy-900/25 group-hover:bg-navy-900/70',
                  )}
                  aria-hidden="true"
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
