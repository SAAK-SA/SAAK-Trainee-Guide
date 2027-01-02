import { ArrowDown } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { ABOUT, VISION, LEADERSHIP, LEADERSHIP_TEAM } from '@/data/content';
import { cn } from '@/lib/cn';
import { Beats } from './Beats';
import { FloorPlan } from './FloorPlan';
import { SignalField } from '@/components/visual/SignalField';
import { ShineBorder } from '@/components/magic/ShineBorder';
import { BorderBeam } from '@/components/magic/BorderBeam';

const chapter = CHAPTERS[0];

/**
 * Chapter 01 — Discover SAAK (Version 3, elite · light register).
 *
 * The chapter opens LIGHT to contrast the dark landing, with a faint
 * navy SignalField tying it to the brand's "living circuit" thread.
 * Acts:
 *   A. Light title plate + signal accent.
 *   B. Leadership — one dark cinematic plate (the chapter's single dark
 *      moment) with a framed CEO portrait + BorderBeam.
 *   C. About — SAAK building photo as a half-bleed backdrop.
 *   D. Vision / Mission — ShineBorder cards; Values grid.
 *   E. Explore Your Workplace — interactive floor plan.
 */
export function Chapter01Welcome() {
  const { t, isRTL } = useLanguage();
  const base = import.meta.env.BASE_URL;

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-ground"
    >
      {/* ═══ A. LIGHT TITLE PLATE + signal accent ═══ */}
      <div className="relative flex min-h-[78svh] w-full items-center overflow-hidden bg-ground">
        <SignalField className="absolute inset-0 -z-10 opacity-60" color="#193D70" pulseColor="#05875D" density={30000} />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{ background: 'radial-gradient(1000px 600px at 70% 40%, rgba(250,250,248,0) 0%, rgba(250,250,248,0.65) 70%, #FAFAF8 100%)' }}
        />
        <div className="shell relative z-10 grid w-full items-center gap-10 py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/70">
              <span className="inline-block h-px w-10 bg-green" />
              <span>{t(REDESIGN_UI.productName)}</span>
              <span aria-hidden="true">·</span>
              <span>{t({ en: 'Chapter One', ar: 'الفصل الأول' })}</span>
            </p>
            <h2
              id={`${chapter.id}-title`}
              className="mt-6 font-sans font-bold text-navy-900"
              style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', letterSpacing: '-0.028em', lineHeight: 0.98 }}
            >
              {t({ en: 'Discover', ar: 'تعرَّف على' })}{' '}
              <span className="text-green">{t({ en: 'SAAK.', ar: 'ساك.' })}</span>
            </h2>
            <p className="mt-8 max-w-reading text-lead text-navy-900/75">
              {t({
                en: 'SAAK International is a leading Saudi company in precision electronics. Before your training begins, get to know the company you are joining — its leadership, its team, and the values that guide its work.',
                ar: 'ساك الدولية شركة سعودية رائدة في الإلكترونيات الدقيقة. قبل أن تبدأ رحلتك التدريبية، تعرَّف على الشركة التي تنضمّ إليها — قيادتها وفريقها والقيم التي توجّه عملها.',
              })}
            </p>
            <a
              href={`#${chapter.id}-leadership`}
              className="mt-10 inline-flex items-center gap-3 text-small font-semibold text-green transition-opacity hover:opacity-80"
            >
              <span>{t({ en: 'Begin with the leadership message', ar: 'ابدأ بكلمة القيادة' })}</span>
              <ArrowDown className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>

          {/* Hanging trainee ID badge */}
          <div className="hidden lg:col-span-5 lg:flex lg:justify-center">
            <div className="relative flex flex-col items-center">
              <span aria-hidden="true" className="h-16 w-[3px] rounded-full bg-gradient-to-b from-navy-900/70 to-navy-900/30" />
              <span aria-hidden="true" className="-mt-1 h-3 w-6 rounded-sm border border-navy-900/40 bg-ground" />
              <div className="badge-sway origin-top">
                <img
                  src={`${base}images/trainee-id.webp`}
                  alt={t({ en: 'SAAK trainee ID card', ar: 'بطاقة المتدرب في ساك' })}
                  loading="lazy"
                  className="w-[230px] rounded-2xl shadow-[0_28px_60px_-24px_rgba(4,13,28,0.6)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ B. LEADERSHIP — single dark cinematic plate ═══ */}
      <div
        id={`${chapter.id}-leadership`}
        data-nav-tone="dark"
        className="relative overflow-hidden bg-navy-950 pb-20 pt-20 text-ground on-dark"
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(135deg, #04101F 0%, #07182F 60%, #0A1F3B 100%)' }} />
        <SignalField className="absolute inset-0 -z-10 opacity-40" color="#2C5490" pulseColor="#05875D" density={32000} />
        <div className="shell relative">
          <p className="inline-flex items-center gap-3 text-label uppercase text-ground/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(LEADERSHIP.eyebrow)}</span>
          </p>
          <h3 className="mt-5 max-w-5xl font-sans text-ground" style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.5rem)', fontWeight: 500, lineHeight: 1.25, letterSpacing: '-0.012em' }}>
            {t(LEADERSHIP.subtitle)}
          </h3>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
            <figure className={cn('lg:col-span-5', isRTL ? 'lg:order-2' : 'lg:order-1')}>
              <div
                className="relative mx-auto w-auto overflow-hidden rounded-md bg-navy-900/60"
                style={{ aspectRatio: '4/5', maxHeight: 'min(54vh, 500px)' }}
              >
                <img src={`${base}${LEADERSHIP.photo}`} alt={t(LEADERSHIP.name)} loading="lazy" className="h-full w-full object-cover object-top" style={{ filter: 'contrast(1.05)' }} />
                <BorderBeam size={110} duration={8} colorFrom="#05875D" colorTo="#19D084" borderWidth={1.5} />
              </div>
              <figcaption className="mt-5 text-center">
                <p className="chapter-tag text-green">{t(LEADERSHIP.roleLabel)}</p>
                <p className="mt-2 font-sans text-[1.25rem] font-semibold text-ground">{t(LEADERSHIP.name)}</p>
              </figcaption>
            </figure>
            <div className={cn('lg:col-span-7', isRTL ? 'lg:order-1' : 'lg:order-2')}>
              <svg aria-hidden="true" width="56" height="42" viewBox="0 0 40 30" fill="none" className="text-green/60">
                <path d="M0 30V18C0 9 5 2 14 0L16 4C10 6 7 11 7 18H16V30H0ZM24 30V18C24 9 29 2 38 0L40 4C34 6 31 11 31 18H40V30H24Z" fill="currentColor" />
              </svg>
              <p className="mt-8 max-w-reading text-ground" style={{ fontSize: 'clamp(1.2rem, 1.5vw, 1.45rem)', lineHeight: 1.85 }}>
                {t(LEADERSHIP.message)}
              </p>
              <footer className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6">
                <span aria-hidden="true" className="h-px w-14 bg-green" />
                <cite className="not-italic">
                  <span className="block text-small font-semibold text-ground">{t(LEADERSHIP.name)}</span>
                  <span className="mt-1 block chapter-tag text-ground/60">{t(LEADERSHIP.roleLabel)}</span>
                </cite>
              </footer>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ B2. LEADERSHIP TEAM — chairman / CEO / EVP ═══ */}
      <div className="bg-ground-200 pb-24 pt-24">
        <div className="shell">
          <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(LEADERSHIP_TEAM.eyebrow)}</span>
          </p>
          <h3 className="mt-6 max-w-4xl font-sans text-navy-900" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.015em' }}>
            {t(LEADERSHIP_TEAM.title)}
          </h3>
          <ul className="mt-14 grid list-none gap-8 p-0 md:grid-cols-3">
            {LEADERSHIP_TEAM.members.map((m, i) => (
              <li
                key={m.id}
                className="group relative overflow-hidden rounded-2xl border border-navy-900/10 bg-navy-950 text-ground shadow-[0_10px_30px_-18px_rgba(4,13,28,0.5)] transition-all duration-300 ease-editorial hover:-translate-y-2 hover:border-green/50 hover:shadow-[0_28px_60px_-24px_rgba(5,135,93,0.45)]"
              >
                {/* Portrait on a deep brand gradient with a head glow */}
                <div
                  className="relative aspect-[4/5] overflow-hidden"
                  style={{ background: 'linear-gradient(180deg, #0A2140 0%, #07182F 55%, #04101F 100%)' }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-[14%] h-40 w-40 -translate-x-1/2 rounded-full opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: 'radial-gradient(circle, rgba(5,135,93,0.5) 0%, transparent 70%)' }}
                  />
                  <img
                    src={`${base}${m.photo}`}
                    alt={t(m.name)}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950 to-transparent" />
                  <span className="absolute left-5 top-5 font-mono text-small font-semibold text-green/80" dir="ltr">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                {/* Caption */}
                <div className="relative p-6 text-center">
                  <span aria-hidden="true" className="mx-auto mb-4 block h-px w-12 bg-green" />
                  <p className="font-sans text-[1.3rem] font-semibold text-ground">{t(m.name)}</p>
                  <p className="mt-2 chapter-tag text-green">{t(m.role)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ═══ C. ABOUT — building photo half-bleed ═══ */}
      <div id={`${chapter.id}-about`} className="relative overflow-hidden bg-ground pb-28 pt-24">
        <div aria-hidden="true" className={cn('absolute inset-y-0 hidden w-[42%] lg:block', isRTL ? 'left-0' : 'right-0')}>
          <img src={`${base}images/saak-building.webp`} alt="" loading="lazy" className="h-full w-full object-cover" style={{ filter: 'contrast(1.05)' }} />
          <div aria-hidden="true" className="absolute inset-0" style={{ background: isRTL ? 'linear-gradient(to left, rgba(250,250,248,0.98) 0%, rgba(250,250,248,0) 35%)' : 'linear-gradient(to right, rgba(250,250,248,0.98) 0%, rgba(250,250,248,0) 35%)' }} />
        </div>
        <div className="shell relative">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
              <span className="inline-block h-px w-10 bg-green" />
              <span>{t(ABOUT.eyebrow)}</span>
            </p>
            <h3 className="mt-6 font-sans text-navy-900" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              {t(ABOUT.title)}
            </h3>
            <p className="mt-8 text-lead text-navy-900/80">{t(ABOUT.lead)}</p>
            <p className="mt-6 text-small text-navy-900/70">{t(ABOUT.body)}</p>
          </div>
          <h4 className="mt-20 inline-flex items-center gap-3 font-sans text-h2 text-navy-900">
            <span aria-hidden="true" className="inline-block h-6 w-1 bg-green" />
            {t(ABOUT.areasTitle)}
          </h4>
          <Beats items={ABOUT.areas} columns={4} />
        </div>
      </div>

      {/* ═══ D. VISION / MISSION / VALUES ═══ */}
      <div id={`${chapter.id}-vision`} className="bg-ground-200 pb-28 pt-24">
        <div className="shell">
          <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(VISION.eyebrow)}</span>
          </p>
          <h3 className="mt-6 max-w-5xl font-sans text-navy-900" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.015em' }}>
            {t(VISION.title)}
          </h3>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <article className="relative overflow-hidden rounded-md bg-ground p-10">
              <ShineBorder borderWidth={1} duration={14} shineColor={['#05875D', '#193D70']} />
              <span className="chapter-tag text-green">{t(VISION.visionLabel)}</span>
              <p className="mt-5 text-lead text-navy-900/85" style={{ lineHeight: 1.7 }}>{t(VISION.vision)}</p>
            </article>
            <article className="relative overflow-hidden rounded-md bg-ground p-10">
              <ShineBorder borderWidth={1} duration={14} shineColor={['#193D70', '#05875D']} />
              <span className="chapter-tag text-green">{t(VISION.missionLabel)}</span>
              <p className="mt-5 text-lead text-navy-900/85" style={{ lineHeight: 1.7 }}>{t(VISION.mission)}</p>
            </article>
          </div>
          <h4 className="mt-20 inline-flex items-center gap-3 font-sans text-h2 text-navy-900">
            <span aria-hidden="true" className="inline-block h-6 w-1 bg-green" />
            {t(VISION.valuesLabel)}
          </h4>
          <Beats items={VISION.values} columns={4} />
        </div>
      </div>

      {/* ═══ E. EXPLORE YOUR WORKPLACE ═══ */}
      <div id={`${chapter.id}-explore`} className="bg-ground pb-28 pt-24">
        <div className="shell">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
              <span className="inline-block h-px w-10 bg-green" />
              <span>{t({ en: 'Section · Explore your workplace', ar: 'القسم · استكشف مقرّك' })}</span>
            </p>
            <h3 className="mt-6 font-sans text-navy-900" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
              {t({ en: 'Explore your workplace.', ar: 'استكشف مقرّك.' })}
            </h3>
            <p className="mt-8 text-lead text-navy-900/75">
              {t({
                en: 'Explore the locations of departments and facilities through the interactive map.',
                ar: 'تعرّف على مواقع الأقسام والمرافق داخل الشركة من خلال الخريطة التفاعلية.',
              })}
            </p>
          </div>
          <div className="mx-auto mt-14" style={{ maxWidth: 1180 }}>
            <FloorPlan />
          </div>
        </div>
      </div>
    </section>
  );
}
