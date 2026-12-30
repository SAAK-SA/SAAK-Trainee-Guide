import { useLanguage } from '@/i18n/LanguageContext';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { STARTING, EXPERIENCE } from '@/data/content';
import { Points } from './Beats';
import { SignalField } from '@/components/visual/SignalField';
import {
  Building2, Users, Briefcase, Search, MessageSquare, Compass,
  type LucideIcon,
} from 'lucide-react';

const chapter = CHAPTERS[1];

const STEP_ICONS: Record<string, LucideIcon> = {
  building: Building2, users: Users, briefcase: Briefcase,
  search: Search, message: MessageSquare,
};

/**
 * Chapter 02 — Your Training Journey (Version 3, elite · light register).
 *
 * Distinct personality: a numbered "journey path". The five STARTING
 * beats become connected stations along a vertical circuit trace, each
 * with its own number, icon and copy. The chapter then steps into a dark
 * EXPERIENCE plate for the day-to-day habits — the chapter's one dark
 * moment, keeping the site varied rather than uniformly dark.
 */
export function Chapter02Journey() {
  const { t, isRTL } = useLanguage();

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-ground"
    >
      {/* ═══ HERO — compact light title plate + signal accent ═══ */}
      <div className="relative flex min-h-[62svh] w-full items-center overflow-hidden bg-ground-200">
        <SignalField className="absolute inset-0 -z-10 opacity-50" color="#193D70" pulseColor="#05875D" density={30000} />
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(900px 540px at 30% 50%, rgba(242,245,247,0) 0%, rgba(242,245,247,0.6) 70%, #F2F5F7 100%)' }} />
        <div className="shell relative z-10 py-24">
          <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(REDESIGN_UI.productName)}</span>
            <span aria-hidden="true">·</span>
            <span>{t({ en: 'Chapter Two', ar: 'الفصل الثاني' })}</span>
          </p>
          <h2
            id={`${chapter.id}-title`}
            className="mt-6 max-w-4xl font-sans font-bold text-navy-900"
            style={{ fontSize: 'clamp(2.6rem, 6.5vw, 5rem)', letterSpacing: '-0.028em', lineHeight: 1 }}
          >
            {t({ en: 'Your training', ar: 'رحلتك' })}{' '}
            <span className="text-green">{t({ en: 'journey.', ar: 'التدريبية.' })}</span>
          </h2>
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">
            {t({
              en: 'From your first day on site to the habits that will carry you through every stage of the programme.',
              ar: 'من يومك الأول على الموقع إلى العادات التي ترافقك طوال مراحل البرنامج.',
            })}
          </p>
        </div>
      </div>

      {/* ═══ IMAGE BAND — the SAAK team ═══ */}
      <div className="relative h-[52vh] min-h-[340px] w-full overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/saak-team.webp`}
          alt={t({ en: 'The SAAK International team', ar: 'فريق ساك الدولية' })}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: 'contrast(1.03) saturate(1.0)', objectPosition: 'center 40%' }}
        />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(4,13,28,0.15) 0%, rgba(4,13,28,0.05) 40%, rgba(4,13,28,0.8) 100%)' }} />
        <div className="shell relative flex h-full items-end pb-10">
          <div className="on-dark text-ground">
            <p className="chapter-tag text-green">{t({ en: 'The team', ar: 'الفريق' })}</p>
            <p className="mt-2 font-sans text-h2 text-ground">{t({ en: 'You’re joining a team that builds together.', ar: 'أنت تنضم إلى فريق يبني معًا.' })}</p>
          </div>
        </div>
      </div>

      {/* ═══ STARTING — numbered journey path ═══ */}
      <div id={`${chapter.id}-starting`} className="bg-ground pb-28 pt-24">
        <div className="shell">
          <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(STARTING.eyebrow)}</span>
          </p>
          <h3 className="mt-6 max-w-reading font-sans text-navy-900" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.015em' }}>
            {t(STARTING.title)}
          </h3>
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">{t(STARTING.lead)}</p>

          <ol className="relative mt-16 list-none p-0">
            {/* vertical trace line */}
            <span
              aria-hidden="true"
              className={isRTL ? 'absolute bottom-6 top-6 right-[27px] w-px' : 'absolute bottom-6 top-6 left-[27px] w-px'}
              style={{ background: 'linear-gradient(to bottom, #05875D, rgba(5,135,93,0.15))' }}
            />
            {STARTING.items.map((item, i) => {
              const Icon = STEP_ICONS[item.icon] ?? Compass;
              return (
                <li key={item.id} className="relative flex gap-7 pb-14 last:pb-0">
                  <div className="relative z-10 flex-shrink-0">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-green/30 bg-ground text-green shadow-sm">
                      <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="pt-1">
                    <span className="font-mono text-small font-semibold text-green" dir="ltr">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h4 className="mt-1 font-sans text-h2 text-navy-900">{t(item.title)}</h4>
                    <p className="mt-3 max-w-reading text-lead text-navy-900/70">{t(item.body)}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* ═══ EXPERIENCE — dark plate ═══ */}
      <div id={`${chapter.id}-experience`} data-nav-tone="dark" className="relative overflow-hidden bg-navy-950 pb-28 pt-24 text-ground on-dark">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(135deg, #04101F 0%, #07182F 60%, #0A1F3B 100%)' }} />
        <SignalField className="absolute inset-0 -z-10 opacity-35" color="#2C5490" pulseColor="#05875D" density={34000} />
        <div className="shell relative">
          <p className="inline-flex items-center gap-3 text-label uppercase text-ground/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(EXPERIENCE.eyebrow)}</span>
          </p>
          <h3 className="mt-6 max-w-reading font-sans text-ground" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.015em' }}>
            {t(EXPERIENCE.title)}
          </h3>
          <p className="mt-8 max-w-reading text-lead text-ground/80">{t(EXPERIENCE.lead)}</p>
          <Points intro={EXPERIENCE.listIntro} items={EXPERIENCE.items} tone="dark" />
        </div>
      </div>
    </section>
  );
}
