import { useLanguage } from '@/i18n/LanguageContext';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { CONDUCT, PROPERTY, COMPLIANCE } from '@/data/content';
import { cn } from '@/lib/cn';
import { HeroSlot } from '@/r3f/HeroSlot';
import { Beats, Points } from './Beats';
import { FloorPlan } from './FloorPlan';

const chapter = CHAPTERS[2];

/**
 * Chapter 03 — Work Environment.
 *
 * Navy industrial plate. Pulls CONDUCT (five pillars + working hours),
 * PROPERTY (five responsibility points) and COMPLIANCE (seven policy
 * points) from the approved content file.
 */
export function Chapter03Environment() {
  const { t, isRTL } = useLanguage();

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-navy-950 text-ground on-dark"
    >
      {/* HERO */}
      <div className="relative flex min-h-[100svh] w-full items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(1200px 700px at 50% 45%, rgba(5,135,93,0.12) 0%, rgba(4,13,28,0) 60%), linear-gradient(180deg, #050F1F 0%, #040D1C 100%)',
          }}
        />

        <div className="shell relative z-10 grid w-full items-center gap-10 pt-[calc(var(--nav-height)+16px)] pb-[80px] lg:grid-cols-12">
          <div className={cn('order-1 lg:col-span-7', isRTL ? 'lg:order-2' : 'lg:order-1')}>
            <HeroSlot model="models/environment.glb" label="Factory CNC + circuit board" tone="navy" heightClass="h-[70vh]" />
          </div>

          <div className={cn('order-2 lg:col-span-5', isRTL ? 'lg:order-1' : 'lg:order-2')}>
            <p className="inline-flex items-center gap-3 text-label uppercase text-ground/70">
              <span>{t(REDESIGN_UI.productName)}</span>
              <span aria-hidden="true">/</span>
              <span className="text-green">{t({ en: 'Chapter Three', ar: 'الفصل الثالث' })}</span>
            </p>

            <h2
              id={`${chapter.id}-title`}
              className="mt-5 text-display-xl text-ground"
              style={{ textShadow: '0 2px 20px rgba(0,0,0,0.35)' }}
            >
              {t({ en: 'Work environment.', ar: 'بيئة العمل.' })}
            </h2>

            <p className="mt-6 max-w-reading text-lead text-ground/80">
              {t({
                en: 'The conduct, the hours and the compliance that make a professional workplace work.',
                ar: 'السلوك والدوام والالتزامات التي تجعل من بيئة العمل بيئة احترافية.',
              })}
            </p>

            <a
              href={`#${chapter.id}-conduct`}
              className="mt-8 inline-flex items-center gap-3 rounded-pill bg-green px-7 py-3.5 text-small font-semibold text-navy-900 transition-transform duration-base ease-editorial hover:-translate-y-0.5"
            >
              {t({ en: 'Read workplace conduct', ar: 'ابدأ الجولة' })}
            </a>
          </div>
        </div>
      </div>

      {/* CONDUCT */}
      <div id={`${chapter.id}-conduct`} className="bg-navy-950 pb-20 pt-20 text-ground on-dark">
        <div className="shell">
          <span className="chapter-tag text-ground/60">{t(CONDUCT.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-ground">{t(CONDUCT.title)}</h3>
          <span className="hair mt-8 bg-white/15" />
          <p className="mt-8 max-w-reading text-lead text-ground/80">{t(CONDUCT.lead)}</p>

          <Beats items={CONDUCT.items} tone="dark" columns={3} />

          <div className="mt-16 flex flex-col gap-6 rounded-md border border-white/15 bg-white/5 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="chapter-tag text-green">{t(CONDUCT.hoursLabel)}</span>
              <p className="mt-2 text-h2 text-ground">{t(CONDUCT.hoursDays)}</p>
            </div>
            <p className="font-mono text-lead text-ground/85">{t(CONDUCT.hoursTime)}</p>
          </div>
        </div>
      </div>

      {/* FLOOR PLAN — know the place */}
      <div id={`${chapter.id}-floorplan`} className="bg-ground pb-20 pt-20 text-navy-900">
        <div className="shell">
          <span className="chapter-tag">
            {t({ en: 'Section · Know the place', ar: 'القسم · اعرف المكان' })}
          </span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">
            {t({ en: 'The site, at a glance.', ar: 'المكان في لمحة.' })}
          </h3>
          <span className="hair mt-8" />
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">
            {t({
              en: 'A schematic layout of the facility — where you will arrive, where you will work, and where to go in an emergency. Click any zone to read about it.',
              ar: 'مخطط توضيحي للمنشأة — أين تصل، وأين تعمل، وأين تذهب في حالات الطوارئ. انقر على أي منطقة لتقرأ عنها.',
            })}
          </p>

          <FloorPlan />
        </div>
      </div>

      {/* PROPERTY */}
      <div id={`${chapter.id}-property`} className="bg-navy-950 pb-20 pt-10 text-ground on-dark">
        <div className="shell">
          <span className="chapter-tag text-ground/60">{t(PROPERTY.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-ground">{t(PROPERTY.title)}</h3>
          <span className="hair mt-8 bg-white/15" />
          <p className="mt-8 max-w-reading text-lead text-ground/80">{t(PROPERTY.lead)}</p>
          <Points intro={PROPERTY.listIntro} items={PROPERTY.items} tone="dark" />
        </div>
      </div>

      {/* COMPLIANCE */}
      <div id={`${chapter.id}-compliance`} className="bg-navy-950 pb-28 pt-10 text-ground on-dark">
        <div className="shell">
          <span className="chapter-tag text-ground/60">{t(COMPLIANCE.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-ground">{t(COMPLIANCE.title)}</h3>
          <span className="hair mt-8 bg-white/15" />
          <p className="mt-8 max-w-reading text-lead text-ground/80">{t(COMPLIANCE.lead)}</p>
          <Points intro={COMPLIANCE.listIntro} items={COMPLIANCE.items} tone="dark" />
        </div>
      </div>
    </section>
  );
}
