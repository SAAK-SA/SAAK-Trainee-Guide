import { useEffect, useRef } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { useLanguage } from '@/i18n/LanguageContext';

interface IndexDrawerProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Full-height index drawer — slides in from the end edge. Lists all
 * chapters with their numbers, bilingual titles and one-line descriptions;
 * each entry jumps to its anchor. Focus is trapped while open.
 */
export function IndexDrawer({ open, onClose }: IndexDrawerProps) {
  const { t, isRTL } = useLanguage();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const focusables = panel.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusables || !focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>('a')?.focus());
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prevFocus?.focus();
    };
  }, [open, onClose]);

  const jump = (id: string) => {
    onClose();
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          'fixed inset-0 z-50 bg-navy-900/60 backdrop-blur-sm transition-opacity duration-base ease-editorial',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t(REDESIGN_UI.openIndex)}
        className={cn(
          'fixed top-0 z-[60] flex h-full w-full max-w-[520px] flex-col bg-ground text-navy-900 shadow-crisp transition-transform duration-slow ease-editorial',
          isRTL ? 'left-0 border-r border-navy-900/10' : 'right-0 border-l border-navy-900/10',
          open
            ? 'translate-x-0'
            : isRTL
              ? '-translate-x-full'
              : 'translate-x-full',
        )}
      >
        <header className="flex items-center justify-between px-8 pt-8 pb-6">
          <div>
            <span className="chapter-tag text-green">{t({ en: 'Contents', ar: 'الفهرس' })}</span>
            <img
              src={`${import.meta.env.BASE_URL}images/saak-wordmark.webp`}
              alt={t(REDESIGN_UI.brandName)}
              className="mt-3 h-7 w-auto"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(REDESIGN_UI.closeIndex)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-navy-900/15 text-navy-900 transition-colors hover:border-green hover:bg-green/8 hover:text-green"
          >
            <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </header>
        <span className="hair mx-8" />

        <ol className="m-0 flex-1 list-none overflow-y-auto px-6 py-6">
          {CHAPTERS.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => jump(c.id)}
                className="group flex w-full items-center gap-5 rounded-xl border border-transparent px-4 py-4 text-start transition-all duration-300 ease-editorial hover:border-green/30 hover:bg-green/[0.04]"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900/5 font-mono text-small font-semibold text-green transition-colors duration-300 group-hover:bg-green group-hover:text-ground" dir="ltr">
                  {c.index}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-h3 text-navy-900 transition-colors group-hover:text-green">
                    {t({ en: c.titleEn, ar: c.titleAr })}
                  </span>
                  <span className="mt-1 block text-small text-navy-900/60">
                    {t({ en: c.descEn, ar: c.descAr })}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'shrink-0 text-green opacity-0 transition-all duration-300 group-hover:opacity-100',
                    isRTL ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1',
                  )}
                >
                  {isRTL ? <ArrowLeft className="h-5 w-5" strokeWidth={1.8} /> : <ArrowRight className="h-5 w-5" strokeWidth={1.8} />}
                </span>
              </button>
            </li>
          ))}
        </ol>

        {/* Footer — work regulations link */}
        <div className="border-t border-navy-900/10 px-8 py-6">
          <a
            href={`${import.meta.env.BASE_URL}work-regulations.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-small font-semibold text-navy-900/75 transition-colors hover:text-green"
          >
            {isRTL ? <ArrowLeft className="h-4 w-4" strokeWidth={1.8} /> : <ArrowRight className="h-4 w-4" strokeWidth={1.8} />}
            {t({ en: 'Work regulations (PDF)', ar: 'لائحة العمل (PDF)' })}
          </a>
        </div>
      </aside>
    </>
  );
}
