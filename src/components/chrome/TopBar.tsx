import { useEffect, useState } from 'react';
import { Menu, Globe } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/i18n/LanguageContext';
import { REDESIGN_UI } from '@/data/chapters';

interface TopBarProps {
  onOpenIndex: () => void;
  /** 'light' over ivory plates, 'dark' over the deep navy factory plate. */
  tone?: 'light' | 'dark';
}

/**
 * Top bar — minimal editorial chrome matching the reference layout.
 *
 *   Right-edge (RTL) / left-edge (LTR): "SAAK" wordmark, inked navy on
 *     ivory, green on the navy chapter plate.
 *   Opposite edge: "EN" language pill + "الفهرس" index trigger with
 *     the hamburger glyph and text.
 *
 * The bar sits over the hero without a background by default; when the
 * reader scrolls past the first viewport it softens onto a translucent
 * plate so it stays legible over chapter plates below.
 */
export function TopBar({ onOpenIndex, tone = 'light' }: TopBarProps) {
  const { t, locale, toggleLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDark = tone === 'dark';
  const chromeColor = isDark ? 'text-ground/85' : 'text-navy-900/80';
  const base = import.meta.env.BASE_URL;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background,border-color] duration-base ease-editorial',
        scrolled
          ? isDark
            ? 'border-b border-white/10 bg-navy-950/60 backdrop-blur-md'
            : 'border-b border-navy-900/8 bg-ground/80 backdrop-blur-md'
          : 'border-b border-transparent',
      )}
      style={{ height: 'var(--nav-height)' }}
    >
      <div className="shell flex h-full items-center justify-between gap-6">
        {/* Index + language, inline-start edge */}
        <div className={cn('flex items-center gap-3', chromeColor)}>
          <button
            type="button"
            onClick={toggleLocale}
            lang={locale === 'ar' ? 'en' : 'ar'}
            aria-label={t(REDESIGN_UI.languageSwitch)}
            className="inline-flex items-center gap-2 rounded-pill text-small font-semibold transition-opacity hover:opacity-70"
          >
            <Globe className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            <span>{locale === 'ar' ? 'EN' : 'العربية'}</span>
          </button>
          <span className={cn('h-4 w-px', isDark ? 'bg-white/20' : 'bg-navy-900/20')} />
          <button
            type="button"
            onClick={onOpenIndex}
            aria-label={t(REDESIGN_UI.openIndex)}
            className="inline-flex items-center gap-2 rounded-pill text-small font-semibold transition-opacity hover:opacity-70"
          >
            <Menu className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            <span>{t({ en: 'Contents', ar: 'الفهرس' })}</span>
          </button>
        </div>

        {/* SAAK logo, inline-end edge */}
        <a href="#top" aria-label={t(REDESIGN_UI.brandName)} className="inline-flex items-center transition-opacity hover:opacity-80">
          <img
            src={`${base}images/${isDark ? 'saak-wordmark-white.webp' : 'saak-wordmark.webp'}`}
            alt={t(REDESIGN_UI.brandName)}
            className="h-7 w-auto md:h-8"
            style={{ transition: 'opacity 240ms ease' }}
          />
        </a>
      </div>
    </header>
  );
}
