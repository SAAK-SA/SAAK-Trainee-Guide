import { useLanguage } from '@/i18n/LanguageContext';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { CONDUCT, PROPERTY, COMPLIANCE } from '@/data/content';
import { Beats, Points } from './Beats';
import { SignalField } from '@/components/visual/SignalField';
import { Clock } from 'lucide-react';

const chapter = CHAPTERS[2];

/**
 * Chapter 03 — The Work Environment (Version 3, elite · varied register).
 *
 * The factory/PCB visual theme was removed per request. The chapter now
 * carries the essential handbook content for the workplace:
 *   - CONDUCT + working hours (dark plate — the chapter's dark moment).
 *   - PROPERTY (company property / equipment care).
 *   - COMPLIANCE (policies & regulations).
 */
export function Chapter03Environment() {
  const { t } = useLanguage();

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-ground"
    >
      {/* ═══ HERO — compact light plate + signal accent ═══ */}
      <div className="relative flex min-h-[62svh] w-full items-center overflow-hidden bg-ground-200">
        <SignalField className="absolute inset-0 -z-10 opacity-50" color="#193D70" pulseColor="#05875D" density={30000} />
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(900px 540px at 30% 50%, rgba(242,245,247,0) 0%, rgba(242,245,247,0.6) 70%, #F2F5F7 100%)' }} />
        <div className="shell relative z-10 py-24">
          <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(REDESIGN_UI.productName)}</span>
            <span aria-hidden="true">·</span>
            <span>{t({ en: 'Chapter Three', ar: 'الفصل الثالث' })}</span>
          </p>
          <h2
            id={`${chapter.id}-title`}
            className="mt-6 max-w-4xl font-sans font-bold text-navy-900"
            style={{ fontSize: 'clamp(2.6rem, 6.5vw, 5rem)', letterSpacing: '-0.028em', lineHeight: 1 }}
          >
            {t({ en: 'The work', ar: 'بيئة' })}{' '}
            <span className="text-green">{t({ en: 'environment.', ar: 'العمل.' })}</span>
          </h2>
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">
            {t({
              en: 'How we conduct ourselves day to day, how we care for company property, and the policies that keep everyone aligned.',
              ar: 'كيف نتصرّف يوميًا، وكيف نحافظ على ممتلكات الشركة، والسياسات التي تبقينا جميعًا على نفس المسار.',
            })}
          </p>
          <a
            href={`#${chapter.id}-conduct`}
            className="mt-10 inline-flex items-center gap-3 rounded-pill bg-green px-7 py-3.5 text-small font-semibold text-ground transition-transform duration-base ease-editorial hover:-translate-y-0.5"
          >
            {t({ en: 'Start the chapter', ar: 'ابدأ الفصل' })}
          </a>
        </div>
      </div>

      {/* ═══ CONDUCT + working hours — dark plate ═══ */}
      <div id={`${chapter.id}-conduct`} data-nav-tone="dark" className="relative overflow-hidden bg-navy-950 pb-24 pt-24 text-ground on-dark">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(135deg, #04101F 0%, #07182F 60%, #0A1F3B 100%)' }} />
        <SignalField className="absolute inset-0 -z-10 opacity-35" color="#2C5490" pulseColor="#05875D" density={34000} />
        <div className="shell relative">
          <p className="inline-flex items-center gap-3 text-label uppercase text-ground/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(CONDUCT.eyebrow)}</span>
          </p>
          <h3 className="mt-6 max-w-reading font-sans text-ground" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.015em' }}>
            {t({ en: 'How we show up, every day.', ar: 'كيف نحضر، كل يوم.' })}
          </h3>
          <p className="mt-8 max-w-reading text-lead text-ground/80">{t(CONDUCT.lead)}</p>
          <Beats items={CONDUCT.items} tone="dark" columns={3} />

          <div className="mt-16 flex flex-col gap-6 overflow-hidden rounded-xl border border-white/15 bg-white/5 p-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-green/15 text-green ring-1 ring-green/25">
                <Clock className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <span className="chapter-tag text-green">{t(CONDUCT.hoursLabel)}</span>
                <p className="mt-1 text-h2 text-ground">{t(CONDUCT.hoursDays)}</p>
              </div>
            </div>
            <p className="font-mono text-lead text-ground/85" dir="ltr">{t(CONDUCT.hoursTime)}</p>
          </div>
        </div>
      </div>

      {/* ═══ PROPERTY — light plate ═══ */}
      <div id={`${chapter.id}-property`} className="bg-ground pb-20 pt-24">
        <div className="shell">
          <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(PROPERTY.eyebrow)}</span>
          </p>
          <h3 className="mt-6 max-w-reading font-sans text-navy-900" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.015em' }}>
            {t(PROPERTY.title)}
          </h3>
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">{t(PROPERTY.lead)}</p>
          <Points intro={PROPERTY.listIntro} items={PROPERTY.items} />
        </div>
      </div>

      {/* ═══ COMPLIANCE — light plate ═══ */}
      <div id={`${chapter.id}-compliance`} className="bg-ground-200 pb-[var(--space-chapter)] pt-24">
        <div className="shell">
          <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(COMPLIANCE.eyebrow)}</span>
          </p>
          <h3 className="mt-6 max-w-reading font-sans text-navy-900" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.015em' }}>
            {t(COMPLIANCE.title)}
          </h3>
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">{t(COMPLIANCE.lead)}</p>
          <Points intro={COMPLIANCE.listIntro} items={COMPLIANCE.items} />
        </div>
      </div>
    </section>
  );
}
