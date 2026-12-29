import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { REDESIGN_UI } from '@/data/chapters';
import { CircuitPattern } from '@/components/visual/CircuitPattern';

interface LandingProps {
  onStart: () => void;
  onOpenIndex: () => void;
}

/**
 * Landing — Version 3 (creative).
 *
 * Cinematic opening: the SAAK facility photograph fills the viewport,
 * dimmed to the industrial-navy tone; the title builds in layers over
 * it. A small PCB-trace motif flows across the lower band as a
 * recurring brand signature. Scroll hint pulses at the bottom.
 */
export function Landing({ onStart, onOpenIndex }: LandingProps) {
  const { t } = useLanguage();
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Stagger-in the title lines on mount. Lightweight CSS animation
  // driven via a data-state attribute — no GSAP required for this.
  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.dataset.state = 'in';
    });
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="landing-title"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-navy-950 text-ground on-dark"
    >
      {/* 1. Hero photograph — full-bleed SAAK building */}
      <img
        src={`${import.meta.env.BASE_URL}images/saak-building.webp`}
        alt=""
        aria-hidden="true"
        loading="eager"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60"
        style={{ filter: 'grayscale(15%) contrast(1.05)' }}
      />
      {/* 2. Industrial navy gradient for legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(4,10,24,0.82) 0%, rgba(4,10,24,0.55) 42%, rgba(4,10,24,0.88) 100%)',
        }}
      />
      {/* 3. PCB trace signature across the lower band */}
      <CircuitPattern
        className="absolute inset-x-0 bottom-0 -z-10 h-[40vh] w-full"
        color="#05875D"
        opacity={0.25}
      />

      {/* 4. Content */}
      <div className="shell relative z-10 flex flex-1 flex-col justify-center pt-[calc(var(--nav-height)+16px)] pb-[80px]">
        <p className="inline-flex items-center gap-3 text-label uppercase text-ground/70">
          <span className="inline-block h-px w-10 bg-green" />
          <span>{t(REDESIGN_UI.brandName)}</span>
          <span aria-hidden="true">·</span>
          <span dir="ltr">INTERACTIVE TRAINING JOURNEY</span>
        </p>

        <h1
          id="landing-title"
          ref={titleRef}
          className="landing-title-v3 mt-8 text-ground"
          data-state="out"
        >
          <span className="line">
            {t({ en: 'INSIDE', ar: 'داخل' })}
          </span>
          <span className="line text-green">
            {t({ en: 'SAAK', ar: 'ساك' })}
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-lead text-ground/80 md:max-w-2xl">
          {t({
            en: 'A guided, art-directed journey through the people, places and processes that make up SAAK International — from your first day to your completion certificate.',
            ar: 'رحلة موجّهة ومُصمَّمة بعناية عبر الأشخاص والأماكن والعمليات التي تُشكّل ساك الدولية — من يومك الأول حتى شهادة إتمام التدريب.',
          })}
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onStart}
            className="group inline-flex items-center gap-3 rounded-pill bg-green px-8 py-4 text-small font-semibold text-ground transition-transform duration-base ease-editorial hover:-translate-y-0.5"
          >
            {t(REDESIGN_UI.startJourney)}
            <ArrowDown className="h-4 w-4 rotate-[-90deg] transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={onOpenIndex}
            className="inline-flex items-center gap-3 rounded-pill border border-ground/25 bg-transparent px-8 py-4 text-small font-semibold text-ground transition-colors hover:border-green hover:text-green"
          >
            {t(REDESIGN_UI.exploreContents)}
          </button>
        </div>

        {/* Stat row — cinematic metadata chips */}
        <dl className="mt-16 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 md:max-w-xl">
          <div>
            <dt className="chapter-tag text-ground/55">{t({ en: 'Chapters', ar: 'الفصول' })}</dt>
            <dd className="mt-2 font-sans text-[2rem] font-semibold tabular-nums text-ground" dir="ltr">
              06
            </dd>
          </div>
          <div>
            <dt className="chapter-tag text-ground/55">{t({ en: 'Languages', ar: 'اللغات' })}</dt>
            <dd className="mt-2 font-sans text-[2rem] font-semibold tabular-nums text-ground" dir="ltr">
              02
            </dd>
          </div>
          <div>
            <dt className="chapter-tag text-ground/55">{t({ en: 'Approx. duration', ar: 'المدة التقديرية' })}</dt>
            <dd className="mt-2 font-sans text-[2rem] font-semibold tabular-nums text-ground" dir="ltr">
              ~15'
            </dd>
          </div>
        </dl>
      </div>

      {/* 5. Scroll affordance */}
      <a
        href="#welcome"
        aria-label={t({ en: 'Scroll to first chapter', ar: 'انتقل للفصل الأول' })}
        className="absolute inset-x-0 bottom-10 z-10 mx-auto flex w-max flex-col items-center gap-1 text-small text-ground/70 transition-colors hover:text-green"
      >
        <span className="chapter-tag text-ground/60">{t({ en: 'SCROLL', ar: 'مرّر' })}</span>
        <span className="relative mt-2 h-10 w-px bg-ground/20">
          <span className="absolute inset-x-0 top-0 h-3 bg-green animate-scroll-indicator" />
        </span>
      </a>
    </section>
  );
}
