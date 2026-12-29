import { ArrowDown, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { ABOUT, VISION, LEADERSHIP } from '@/data/content';
import { cn } from '@/lib/cn';
import { HeroSlot } from '@/r3f/HeroSlot';
import { Beats } from './Beats';
import { FloorPlan } from './FloorPlan';

const chapter = CHAPTERS[0];

/**
 * Chapter 01 — Welcome / Discover SAAK.
 *
 * Hero (3D slot reserved) + chapter title block, then the approved
 * ABOUT block (four areas of work) and the VISION block (vision,
 * mission, four values).
 */
export function Chapter01Welcome() {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-ground"
    >
      {/* HERO */}
      <div className="relative flex min-h-[100svh] w-full items-center overflow-hidden">
        <div className="shell relative z-10 grid flex-1 items-center gap-10 pt-[calc(var(--nav-height)+12px)] pb-[80px] lg:grid-cols-12 lg:gap-6">
          <div className={cn('order-1 lg:col-span-7', isRTL ? 'lg:order-2' : 'lg:order-1')}>
            <HeroSlot model="models/badge.glb" label="Trainee ID badge" tone="ivory" heightClass="h-[70vh]" />
          </div>

          <div className={cn('order-2 lg:col-span-5', isRTL ? 'lg:order-1' : 'lg:order-2')}>
            <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/55">
              <span>{t(REDESIGN_UI.productName)}</span>
              <span aria-hidden="true">/</span>
              <span className="text-green">{t({ en: 'Chapter One', ar: 'الفصل الأول' })}</span>
            </p>

            <h2 id={`${chapter.id}-title`} className="mt-5 text-display-xl text-navy-900">
              {t({ en: 'Discover SAAK.', ar: 'تعرّف على ساك.' })}
            </h2>

            <p className="mt-6 max-w-reading text-lead text-navy-900/70">
              {t({
                en: 'A Saudi company in electronics and engineering — and the workplace that will shape your training.',
                ar: 'شركة سعودية في الإلكترونيات والهندسة — وبيئة العمل التي ستُشكِّل تدريبك.',
              })}
            </p>

            <a
              href={`#${chapter.id}-about`}
              className="mt-8 inline-flex items-center gap-3 text-small font-semibold text-green transition-opacity hover:opacity-80"
            >
              <span>{t(REDESIGN_UI.exploreChapter)}</span>
              <ArrowIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>

        <a
          href={`#${chapter.id}-about`}
          aria-label={t({ en: 'Scroll for more', ar: 'مرّر للمتابعة' })}
          className="absolute inset-x-0 bottom-16 mx-auto flex w-max flex-col items-center gap-1 text-small text-navy-900/60 transition-colors hover:text-green"
        >
          <ArrowDown className="h-4 w-4 animate-bounce" strokeWidth={1.8} aria-hidden="true" />
          <span>{t({ en: 'Scroll', ar: 'مرّر للمتابعة' })}</span>
        </a>
      </div>

      {/* LEADERSHIP — CEO welcome */}
      <div id={`${chapter.id}-leadership`} className="bg-ground-200 pb-24 pt-20">
        <div className="shell">
          <span className="chapter-tag">{t(LEADERSHIP.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">
            {t(LEADERSHIP.subtitle)}
          </h3>
          <span className="hair mt-8" />

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
            <figure className={cn('order-1 flex flex-col items-center gap-4 lg:col-span-4', isRTL ? 'lg:order-2' : 'lg:order-1')}>
              <div className="relative overflow-hidden rounded-md bg-navy-900/8" style={{ aspectRatio: '4/5', width: '100%', maxWidth: 360 }}>
                <img
                  src={`${import.meta.env.BASE_URL}${LEADERSHIP.photo}`}
                  alt={t(LEADERSHIP.name)}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="text-center">
                <p className="chapter-tag text-green">{t(LEADERSHIP.roleLabel)}</p>
                <p className="mt-2 text-h3 text-navy-900">{t(LEADERSHIP.name)}</p>
              </figcaption>
            </figure>

            <blockquote className={cn('order-2 lg:col-span-8', isRTL ? 'lg:order-1' : 'lg:order-2')}>
              <svg aria-hidden="true" width="40" height="30" viewBox="0 0 40 30" fill="none" className="text-green/60">
                <path d="M0 30V18C0 9 5 2 14 0L16 4C10 6 7 11 7 18H16V30H0ZM24 30V18C24 9 29 2 38 0L40 4C34 6 31 11 31 18H40V30H24Z" fill="currentColor" />
              </svg>
              <p className="mt-6 text-lead leading-[1.9] text-navy-900/85" style={{ fontSize: '1.2rem' }}>
                {t(LEADERSHIP.message)}
              </p>
              <footer className="mt-8 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-10 bg-green" />
                <cite className="not-italic text-small font-semibold text-navy-900/70">
                  {t(LEADERSHIP.name)} · {t(LEADERSHIP.roleLabel)}
                </cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>

      {/* ABOUT — who we are */}
      <div id={`${chapter.id}-about`} className="bg-ground pb-28 pt-20">
        <div className="shell">
          <span className="chapter-tag">{t(ABOUT.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">{t(ABOUT.title)}</h3>
          <span className="hair mt-8" />
          <div className="mt-8 grid gap-10 lg:grid-cols-5">
            <p className="max-w-reading text-lead text-navy-900/75 lg:col-span-3">{t(ABOUT.lead)}</p>
            <p className="max-w-reading text-small text-navy-900/70 lg:col-span-2">{t(ABOUT.body)}</p>
          </div>

          <h4 className="mt-16 text-h2 text-navy-900">{t(ABOUT.areasTitle)}</h4>
          <Beats items={ABOUT.areas} columns={4} />
        </div>
      </div>

      {/* VISION — vision / mission / values */}
      <div id={`${chapter.id}-vision`} className="bg-ground-200 pb-28 pt-20">
        <div className="shell">
          <span className="chapter-tag">{t(VISION.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">{t(VISION.title)}</h3>
          <span className="hair mt-8" />

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div className="rounded-md bg-ground p-8">
              <span className="chapter-tag text-green">{t(VISION.visionLabel)}</span>
              <p className="mt-4 text-lead text-navy-900/80">{t(VISION.vision)}</p>
            </div>
            <div className="rounded-md bg-ground p-8">
              <span className="chapter-tag text-green">{t(VISION.missionLabel)}</span>
              <p className="mt-4 text-lead text-navy-900/80">{t(VISION.mission)}</p>
            </div>
          </div>

          <h4 className="mt-16 text-h2 text-navy-900">{t(VISION.valuesLabel)}</h4>
          <Beats items={VISION.values} columns={4} />
        </div>
      </div>

      {/* EXPLORE YOUR WORKPLACE — interactive floor plan */}
      <div id={`${chapter.id}-explore`} className="bg-ground pb-28 pt-20">
        <div className="shell max-w-none px-gutter">
          <div className="mx-auto max-w-shell">
            <span className="chapter-tag">
              {t({ en: 'Section · Explore your workplace', ar: 'القسم · استكشف مقرّك' })}
            </span>
            <h3 className="mt-4 max-w-reading text-h1 text-navy-900">
              {t({ en: 'Explore your workplace.', ar: 'استكشف مقرّك.' })}
            </h3>
            <span className="hair mt-8" />
            <p className="mt-8 max-w-reading text-lead text-navy-900/75">
              {t({
                en: 'Explore the locations of departments and facilities through the interactive map.',
                ar: 'تعرّف على مواقع الأقسام والمرافق داخل الشركة من خلال الخريطة التفاعلية.',
              })}
            </p>
          </div>

          <div className="mx-auto mt-10" style={{ maxWidth: 1180 }}>
            <FloorPlan />
          </div>
        </div>
      </div>
    </section>
  );
}
