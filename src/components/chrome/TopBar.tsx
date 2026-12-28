import { useEffect, useState } from 'react';
import { Globe, LayoutList } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useLanguage } from '@/i18n/LanguageContext';
import { REDESIGN_UI } from '@/data/chapters';

interface TopBarProps {
  onOpenIndex: () => void;
}

/**
 * Top bar — logo lockup on one side, language + index controls on the
 * other. Transparent over the hero, then condenses onto an ivory plate
 * with a hairline so it reads cleanly against chapter plates.
 */
export function TopBar({ onOpenIndex }: TopBarProps) {
  const { t, locale, toggleLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background,border-color] duration-base ease-editorial',
        scrolled
          ? 'border-b border-navy-900/8 bg-ground/80 backdrop-blur-md'
          : 'border-b border-transparent',
      )}
      style={{ height: 'var(--nav-height)' }}
    >
      <div className="shell flex h-full items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3 rounded-sm" aria-label={t(REDESIGN_UI.brandName)}>
          <LogoMark />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-[13px] font-semibold tracking-[0.14em] text-navy-900">
              {t(REDESIGN_UI.brandName)}
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-navy-900/55">
              {t(REDESIGN_UI.productName)}
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t(REDESIGN_UI.languageSwitch)}
            lang={locale === 'ar' ? 'en' : 'ar'}
            className="inline-flex items-center gap-2 rounded-pill border border-navy-900/15 bg-ground px-3.5 py-1.5 text-small font-semibold text-navy-900 transition-colors hover:border-green hover:text-green"
          >
            <Globe className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            <span>{locale === 'ar' ? 'EN' : 'العربية'}</span>
          </button>
          <button
            type="button"
            onClick={onOpenIndex}
            aria-label={t(REDESIGN_UI.openIndex)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-pill border border-navy-900/15 bg-ground text-navy-900 transition-colors hover:border-green hover:text-green"
          >
            <LayoutList className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}

/**
 * Logo mark — uses /public/logo.png if present (preserves the official
 * SAAK logo uploaded to the production repo); falls back to a compact
 * navy tile with the brand's green accent dots.
 */
function LogoMark() {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt=""
        onError={() => setFailed(true)}
        className="h-9 w-auto object-contain"
        aria-hidden="true"
      />
    );
  }

  return (
    <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none" aria-hidden="true">
      <rect x="0" y="0" width="36" height="36" rx="8" fill="var(--saak-navy-900)" />
      <path d="M9 25 L15 25 L21 11 L27 11" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <circle cx="9" cy="25" r="2.4" fill="var(--saak-green)" />
      <circle cx="27" cy="11" r="2" fill="var(--saak-green)" />
    </svg>
  );
}
