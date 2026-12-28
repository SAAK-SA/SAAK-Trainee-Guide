import { ArrowDown } from 'lucide-react';
import { Suspense } from 'react';
import { Stage } from '@/r3f/Stage';
import { Badge } from '@/r3f/Badge';
import { Float } from '@react-three/drei';
import { useLanguage } from '@/i18n/LanguageContext';
import { REDESIGN_UI } from '@/data/chapters';
import { cn } from '@/lib/cn';

interface LandingProps {
  onStart: () => void;
  onOpenIndex: () => void;
}

/**
 * Landing — full-viewport editorial hero with a floating 3D badge on one
 * side and an editorial title block on the other.
 *
 * Mobile: badge becomes a shorter stage above the text so the typography
 * still carries the first impression.
 */
export function Landing({ onStart, onOpenIndex }: LandingProps) {
  const { t, isRTL } = useLanguage();

  return (
    <section
      id="top"
      aria-labelledby="landing-title"
      className="relative isolate flex min-h-[100svh] w-full overflow-hidden bg-ground pt-[var(--nav-height)]"
    >
      {/* Vertical hairline aligned to the gutter — a subtle engineering mark */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute top-[var(--nav-height)] bottom-0 w-px bg-navy-900/8',
          isRTL ? 'right-[var(--space-gutter)]' : 'left-[var(--space-gutter)]',
        )}
      />

      <div className="shell relative z-10 grid flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
        {/* Text column */}
        <div className="order-2 lg:order-1 lg:col-span-6 py-10 lg:py-16">
          <p className="chapter-tag">SAAK · 2026</p>

          <h1
            id="landing-title"
            className="mt-6 text-display-xl text-navy-900"
          >
            <span className="block">{t({ en: 'Trainee', ar: 'دليل' })}</span>
            <span className="block text-green">{t({ en: 'Handbook', ar: 'المتدرب' })}</span>
          </h1>

          <span aria-hidden="true" className="hair mt-6 max-w-[180px] origin-left animate-hair-draw bg-navy-900/40" />

          <p className="mt-6 max-w-reading text-lead text-navy-900/70">
            {t(REDESIGN_UI.subtitle)}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStart}
              className="group inline-flex items-center gap-3 rounded-pill bg-navy-900 px-7 py-3.5 text-small font-semibold text-ground transition-transform duration-base ease-editorial hover:-translate-y-0.5"
            >
              {t(REDESIGN_UI.startJourney)}
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-green" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenIndex}
              className="inline-flex items-center gap-3 rounded-pill border border-navy-900/20 bg-transparent px-7 py-3.5 text-small font-semibold text-navy-900 transition-colors hover:border-green hover:text-green"
            >
              {t(REDESIGN_UI.exploreContents)}
            </button>
          </div>

          <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 text-small text-navy-900/70">
            <div>
              <dt className="chapter-tag mb-1">{t({ en: 'Chapters', ar: 'فصول' })}</dt>
              <dd className="font-mono text-h2 text-navy-900">06</dd>
            </div>
            <div>
              <dt className="chapter-tag mb-1">{t({ en: 'Languages', ar: 'لغات' })}</dt>
              <dd className="font-mono text-h2 text-navy-900">02</dd>
            </div>
            <div>
              <dt className="chapter-tag mb-1">{t({ en: 'Duration', ar: 'قراءة' })}</dt>
              <dd className="font-mono text-h2 text-navy-900">~15′</dd>
            </div>
          </dl>
        </div>

        {/* 3D column */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <div className="relative mx-auto h-[380px] w-full max-w-[560px] lg:h-[560px]">
            <Suspense fallback={null}>
              <Stage interactive cameraPosition={[0, 0.3, 4.6]} fov={32}>
                <Float
                  speed={1.2}
                  rotationIntensity={0.25}
                  floatIntensity={0.6}
                  floatingRange={[-0.08, 0.08]}
                >
                  <Badge swing scale={1.0} />
                </Float>
              </Stage>
            </Suspense>

            {/* Corner meta tag — editorial detail */}
            <div
              aria-hidden="true"
              className={cn(
                'absolute bottom-3 flex items-center gap-2 text-navy-900/50',
                isRTL ? 'left-3' : 'right-3',
              )}
            >
              <span className="h-1 w-1 rounded-full bg-green" />
              <span className="chapter-tag">{t(REDESIGN_UI.placeholderNote)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll affordance */}
      <a
        href="#welcome"
        aria-label={t({ en: 'Scroll to first chapter', ar: 'تابع إلى الفصل الأول' })}
        className="absolute inset-x-0 bottom-6 mx-auto flex w-max items-center gap-2 text-small text-navy-900/60 transition-colors hover:text-green"
      >
        <span>{t({ en: 'Scroll', ar: 'مرّر' })}</span>
        <ArrowDown className="h-4 w-4 animate-bounce" strokeWidth={1.8} aria-hidden="true" />
      </a>
    </section>
  );
}
