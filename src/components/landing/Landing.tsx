import { ArrowDown } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { REDESIGN_UI } from '@/data/chapters';
import { cn } from '@/lib/cn';
import { HeroSlot } from '@/r3f/HeroSlot';

interface LandingProps {
  onStart: () => void;
  onOpenIndex: () => void;
}

/**
 * Landing — editorial hero. The hero figure is a native Three.js scene
 * (HeroSlot) that loads models/badge.glb from public/ when present; if
 * no GLB is there yet, HeroSlot renders a clearly-labelled empty slot
 * so we never silently substitute a static image. Full-viewport ivory
 * background is continuous with chapter 01 to keep the scene unbroken.
 */
export function Landing({ onStart, onOpenIndex }: LandingProps) {
  const { t, isRTL } = useLanguage();

  return (
    <section
      id="top"
      aria-labelledby="landing-title"
      className="relative isolate flex min-h-[100svh] w-full overflow-hidden bg-ground"
    >
      <div className="shell relative z-10 grid flex-1 items-center gap-10 pt-[calc(var(--nav-height)+16px)] pb-[72px] lg:grid-cols-12 lg:gap-6">
        {/* 3D hero — Three.js canvas with transparent background */}
        <div className={cn('order-1 lg:col-span-7', isRTL ? 'lg:order-2' : 'lg:order-1')}>
          <HeroSlot model="models/badge.glb" label="Trainee ID badge" tone="ivory" heightClass="h-[70vh]" />
        </div>

        {/* Title block */}
        <div className={cn('order-2 lg:col-span-5', isRTL ? 'lg:order-1' : 'lg:order-2')}>
          <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
            <span>{t(REDESIGN_UI.brandName)}</span>
            <span aria-hidden="true">·</span>
            <span dir="ltr">2026</span>
          </p>

          <h1 id="landing-title" className="mt-6 text-display-2xl text-navy-900">
            <span className="block">{t({ en: 'Trainee', ar: 'دليل' })}</span>
            <span className="block text-green">{t({ en: 'Handbook', ar: 'المتدرب' })}</span>
          </h1>

          <span aria-hidden="true" className="mt-6 block h-px w-24 origin-left bg-navy-900/60" />

          <p className="mt-6 max-w-reading text-lead text-navy-900/70">
            {t(REDESIGN_UI.subtitle)}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStart}
              className="group inline-flex items-center gap-3 rounded-pill bg-green px-7 py-3.5 text-small font-semibold text-ground transition-transform duration-base ease-editorial hover:-translate-y-0.5"
            >
              {t(REDESIGN_UI.startJourney)}
              <ArrowDown className="h-4 w-4 rotate-[-90deg]" strokeWidth={1.8} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenIndex}
              className="inline-flex items-center gap-3 rounded-pill border border-navy-900/20 bg-transparent px-7 py-3.5 text-small font-semibold text-navy-900 transition-colors hover:border-green hover:text-green"
            >
              {t(REDESIGN_UI.exploreContents)}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#welcome"
        aria-label={t({ en: 'Scroll to first chapter', ar: 'انتقل للفصل الأول' })}
        className="absolute inset-x-0 bottom-14 mx-auto flex w-max flex-col items-center gap-1 text-small text-navy-900/60 transition-colors hover:text-green"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" strokeWidth={1.8} aria-hidden="true" />
        <span>{t({ en: 'Scroll', ar: 'مرّر للمتابعة' })}</span>
      </a>
    </section>
  );
}
