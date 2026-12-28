import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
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
        <header className="flex items-center justify-between px-8 pt-8 pb-5">
          <div>
            <span className="eyebrow">{t({ en: 'Contents', ar: 'الفهرس' })}</span>
            <h2 className="mt-2 text-h2">{t(REDESIGN_UI.productName)}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(REDESIGN_UI.closeIndex)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-navy-900/15 text-navy-900 transition-colors hover:border-green hover:text-green"
          >
            <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </header>
        <span className="hair mx-8" />

        <ol className="m-0 flex-1 list-none overflow-y-auto px-8 py-6">
          {CHAPTERS.map((c) => (
            <li key={c.id} className="border-b border-navy-900/8 last:border-b-0">
              <button
                type="button"
                onClick={() => jump(c.id)}
                className="group flex w-full items-start gap-5 py-5 text-start transition-colors"
              >
                <span className="chapter-tag w-10 shrink-0 pt-1">{c.index}</span>
                <span className="flex-1">
                  <span className="block text-h3 text-navy-900 transition-colors group-hover:text-green">
                    {t({ en: c.titleEn, ar: c.titleAr })}
                  </span>
                  <span className="mt-1 block text-small text-navy-900/60">
                    {t({ en: c.descEn, ar: c.descAr })}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </aside>
    </>
  );
}
