import { useLanguage } from '@/i18n/LanguageContext';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { SAFETY, CONFIDENTIALITY } from '@/data/content';
import { cn } from '@/lib/cn';
import { HeroSlot } from '@/r3f/HeroSlot';
import { Beats, Points } from './Beats';

const chapter = CHAPTERS[3];

/**
 * Chapter 04 — Security & Safety.
 *
 * Ice-blue plate. Pulls SAFETY (four protective practices) and
 * CONFIDENTIALITY (five information-handling points) from the approved
 * content file.
 */
export function Chapter04Safety() {
  const { t, isRTL } = useLanguage();

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-ground-200 text-navy-900"
    >
      {/* HERO */}
      <div className="relative flex min-h-[100svh] w-full items-center overflow-hidden">
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute top-[22vh] select-none font-sans font-semibold leading-none text-navy-900/8',
            isRTL ? 'left-[6vw]' : 'right-[6vw]',
          )}
          style={{ fontSize: 'min(40vw, 500px)', letterSpacing: '-0.05em' }}
        >
          {chapter.index}
        </span>

        <div className="shell relative z-10 grid flex-1 items-center gap-10 pt-[calc(var(--nav-height)+16px)] pb-[80px] lg:grid-cols-12 lg:gap-6">
          <div className={cn('order-1 lg:col-span-7', isRTL ? 'lg:order-2' : 'lg:order-1')}>
            <HeroSlot model="models/safety.glb" label="Safety helmet + glasses" tone="ice" heightClass="h-[70vh]" />
          </div>

          <div className={cn('order-2 lg:col-span-5', isRTL ? 'lg:order-1' : 'lg:order-2')}>
            <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/55">
              <span>{t(REDESIGN_UI.productName)}</span>
              <span aria-hidden="true">/</span>
              <span className="text-green">{t({ en: 'Chapter Four', ar: 'الفصل الرابع' })}</span>
            </p>

            <h2 id={`${chapter.id}-title`} className="mt-5 text-display-xl text-navy-900">
              {t({ en: 'Safety & security.', ar: 'الأمن والسلامة.' })}
            </h2>

            <p className="mt-6 max-w-reading text-lead text-navy-900/70">
              {t({
                en: 'Protective practice on the factory floor, and the confidentiality that protects the trust clients place in us.',
                ar: 'الممارسات الوقائية داخل المصنع، والسرية التي تحمي ثقة عملائنا.',
              })}
            </p>

            <a
              href={`#${chapter.id}-safety`}
              className="mt-8 inline-flex items-center gap-3 rounded-pill bg-green px-7 py-3.5 text-small font-semibold text-ground transition-transform duration-base ease-editorial hover:-translate-y-0.5"
            >
              {t({ en: 'Start the chapter', ar: 'ابدأ الفصل' })}
            </a>
          </div>
        </div>
      </div>

      {/* SAFETY */}
      <div id={`${chapter.id}-safety`} className="bg-ground pb-20 pt-20">
        <div className="shell">
          <span className="chapter-tag">{t(SAFETY.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">{t(SAFETY.title)}</h3>
          <span className="hair mt-8" />
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">{t(SAFETY.lead)}</p>
          <Beats items={SAFETY.items} columns={2} />
        </div>
      </div>

      {/* CONFIDENTIALITY */}
      <div id={`${chapter.id}-confidentiality`} className="bg-ground-200 pb-28 pt-10">
        <div className="shell">
          <span className="chapter-tag">{t(CONFIDENTIALITY.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">{t(CONFIDENTIALITY.title)}</h3>
          <span className="hair mt-8" />
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">{t(CONFIDENTIALITY.lead)}</p>
          <Points intro={CONFIDENTIALITY.listIntro} items={CONFIDENTIALITY.items} />
        </div>
      </div>
    </section>
  );
}
