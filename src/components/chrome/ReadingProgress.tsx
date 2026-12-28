import { useEffect, useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { REDESIGN_UI } from '@/data/chapters';

/**
 * Thin reading-progress bar pinned to the top of the viewport (under
 * the TopBar). Pure CSS width driven by scrollY / documentHeight, with
 * requestAnimationFrame throttling so it stays smooth on long pages.
 */
export function ReadingProgress() {
  const { t } = useLanguage();
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    let frame: number;
    const tick = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / max));
      setRatio(next);
      frame = 0;
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(tick);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="fixed inset-x-0 z-50 h-px bg-navy-900/8"
      style={{ top: 'var(--nav-height)' }}
      role="progressbar"
      aria-label={t(REDESIGN_UI.readingProgress)}
      aria-valuenow={Math.round(ratio * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full origin-left bg-green transition-[transform] duration-100 ease-linear"
        style={{ transform: `scaleX(${ratio})` }}
      />
    </div>
  );
}
