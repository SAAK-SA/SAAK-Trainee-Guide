import { useLanguage } from '@/i18n/LanguageContext';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { STARTING, EXPERIENCE } from '@/data/content';
import { cn } from '@/lib/cn';
import { HeroSlot } from '@/r3f/HeroSlot';
import { Beats, Points } from './Beats';

const chapter = CHAPTERS[1];

/**
 * Chapter 02 — Your Training Journey. Brings together STARTING (five
 * on-ramp beats) and EXPERIENCE (six ways to get the most from each
 * day). Hero is a reserved 3D slot for the training-notebook model.
 */
export function Chapter02Journey() {
  const { t, isRTL } = useLanguage();

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-ground-200"
    >
      {/* HERO */}
      <div className="relative flex min-h-[100svh] w-full items-center overflow-hidden">
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute top-[14vh] select-none font-sans font-semibold leading-none text-navy-900/6',
            isRTL ? 'left-[6vw]' : 'right-[6vw]',
          )}
          style={{ fontSize: 'min(42vw, 520px)', letterSpacing: '-0.05em' }}
        >
          {chapter.index}
        </span>

        <div className="shell relative z-10 grid flex-1 items-center gap-10 pt-[calc(var(--nav-height)+12px)] pb-[80px] lg:grid-cols-12 lg:gap-6">
          <div className={cn('order-1 lg:col-span-7', isRTL ? 'lg:order-2' : 'lg:order-1')}>
            <HeroSlot model="models/notebook.glb" label="Training notebook" tone="ivory" heightClass="h-[70vh]" />
          </div>

          <div className={cn('order-2 lg:col-span-5', isRTL ? 'lg:order-1' : 'lg:order-2')}>
            <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/55">
              <span>{t(REDESIGN_UI.productName)}</span>
              <span aria-hidden="true">/</span>
              <span className="text-green">{t({ en: 'Chapter Two', ar: 'الفصل الثاني' })}</span>
            </p>

            <h2 id={`${chapter.id}-title`} className="mt-5 text-display-xl text-navy-900">
              {t({ en: 'Your training journey.', ar: 'رحلتك التدريبية.' })}
            </h2>

            <p className="mt-6 max-w-reading text-lead text-navy-900/70">
              {t({
                en: 'From your first day on site to the habits that will carry you through every stage of the programme.',
                ar: 'من يومك الأول على الموقع إلى العادات التي ترافقك طوال مراحل البرنامج.',
              })}
            </p>
          </div>
        </div>
      </div>

      {/* STARTING */}
      <div id={`${chapter.id}-starting`} className="bg-ground pb-28 pt-20">
        <div className="shell">
          <span className="chapter-tag">{t(STARTING.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">{t(STARTING.title)}</h3>
          <span className="hair mt-8" />
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">{t(STARTING.lead)}</p>
          <Beats items={STARTING.items} columns={3} />
        </div>
      </div>

      {/* EXPERIENCE */}
      <div id={`${chapter.id}-experience`} className="bg-navy-950 pb-28 pt-20 text-ground on-dark">
        <div className="shell">
          <span className="chapter-tag text-ground/60">{t(EXPERIENCE.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-ground">{t(EXPERIENCE.title)}</h3>
          <span className="hair mt-8 bg-white/15" />
          <p className="mt-8 max-w-reading text-lead text-ground/80">{t(EXPERIENCE.lead)}</p>
          <Points intro={EXPERIENCE.listIntro} items={EXPERIENCE.items} tone="dark" />
        </div>
      </div>
    </section>
  );
}
