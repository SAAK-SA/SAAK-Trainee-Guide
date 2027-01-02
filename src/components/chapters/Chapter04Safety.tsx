import { useLanguage } from '@/i18n/LanguageContext';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { SAFETY, CONFIDENTIALITY } from '@/data/content';
import { Points } from './Beats';
import { SignalField } from '@/components/visual/SignalField';
import { SafetyGear } from '@/components/visual/SafetyGear';
import { ConfidentialityLock } from '@/components/visual/ConfidentialityLock';
import { ShieldCheck, Lock } from 'lucide-react';

const chapter = CHAPTERS[3];

/**
 * Chapter 04 — Security & Safety (Version 3, elite · varied register).
 *
 * Distinct personality: a "protect / contain" pairing. SAFETY opens on a
 * light plate with a green signal wash (the protective, on-floor half);
 * CONFIDENTIALITY lands on a dark "vault" plate with a lock motif (the
 * contained, trust half) — the chapter's single dark moment.
 */
export function Chapter04Safety() {
  const { t } = useLanguage();

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-ground"
    >
      {/* ═══ HERO — compact light plate + green signal wash ═══ */}
      <div className="relative flex min-h-[62svh] w-full items-center overflow-hidden bg-ground-200">
        <SignalField className="absolute inset-0 -z-10 opacity-55" color="#05875D" pulseColor="#193D70" density={30000} />
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(900px 540px at 30% 50%, rgba(242,245,247,0) 0%, rgba(242,245,247,0.62) 70%, #F2F5F7 100%)' }} />
        <div className="shell relative z-10 py-24">
          <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(REDESIGN_UI.productName)}</span>
            <span aria-hidden="true">·</span>
            <span>{t({ en: 'Chapter Four', ar: 'الفصل الرابع' })}</span>
          </p>
          <h2
            id={`${chapter.id}-title`}
            className="mt-6 max-w-4xl font-sans font-bold text-navy-900"
            style={{ fontSize: 'clamp(2.6rem, 6.5vw, 5rem)', letterSpacing: '-0.028em', lineHeight: 1 }}
          >
            {t({ en: 'Safety &', ar: 'الأمن' })}{' '}
            <span className="text-green">{t({ en: 'security.', ar: 'والسلامة.' })}</span>
          </h2>
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">
            {t({
              en: 'Protective practice on the factory floor, and the confidentiality that protects the trust clients place in us.',
              ar: 'الممارسات الوقائية داخل المصنع، والسرية التي تحمي ثقة عملائنا.',
            })}
          </p>
          <a
            href={`#${chapter.id}-safety`}
            className="mt-10 inline-flex items-center gap-3 rounded-pill bg-green px-7 py-3.5 text-small font-semibold text-ground transition-transform duration-base ease-editorial hover:-translate-y-0.5"
          >
            {t({ en: 'Start the chapter', ar: 'ابدأ الفصل' })}
          </a>
        </div>
      </div>

      {/* ═══ SAFETY — light protective plate ═══ */}
      <div id={`${chapter.id}-safety`} className="bg-ground pb-24 pt-24">
        <div className="shell">
          <span className="inline-flex items-center gap-3 rounded-pill bg-green/10 px-4 py-2 text-green">
            <ShieldCheck className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            <span className="chapter-tag text-green">{t(SAFETY.eyebrow)}</span>
          </span>
          <h3 className="mt-6 max-w-reading font-sans text-navy-900" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.015em' }}>
            {t(SAFETY.title)}
          </h3>
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">{t(SAFETY.lead)}</p>
          <SafetyGear items={SAFETY.items} />
        </div>
      </div>

      {/* ═══ IMAGE BAND — precision work under safe conditions ═══ */}
      <div className="relative h-[44vh] min-h-[300px] w-full overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/saak-pcb-work.webp`}
          alt={t({ en: 'Precision work in a controlled environment', ar: 'عمل دقيق في بيئة مضبوطة' })}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: 'center 55%' }}
        />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(4,13,28,0.25) 0%, rgba(4,13,28,0.1) 45%, rgba(4,13,28,0.8) 100%)' }} />
        <div className="shell relative flex h-full items-end pb-10">
          <div className="on-dark text-ground">
            <p className="chapter-tag text-green">{t({ en: 'Precision & care', ar: 'دقّة وحرص' })}</p>
            <p className="mt-2 max-w-2xl font-sans text-h2 text-ground">{t({ en: 'Careful hands, protected environment.', ar: 'أيدٍ حريصة، وبيئة محميّة.' })}</p>
          </div>
        </div>
      </div>

      {/* ═══ CONFIDENTIALITY — dark "vault" plate ═══ */}
      <div id={`${chapter.id}-confidentiality`} data-nav-tone="dark" className="relative overflow-hidden bg-navy-950 pb-28 pt-24 text-ground on-dark">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(135deg, #04101F 0%, #07182F 60%, #0A1F3B 100%)' }} />
        <SignalField className="absolute inset-0 -z-10 opacity-35" color="#2C5490" pulseColor="#05875D" density={34000} />
        <div className="shell relative">
          <span className="inline-flex items-center gap-3 rounded-pill border border-white/15 px-4 py-2 text-green">
            <Lock className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            <span className="chapter-tag text-green">{t(CONFIDENTIALITY.eyebrow)}</span>
          </span>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <h3 className="mt-6 max-w-reading font-sans text-ground" style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.015em' }}>
                {t(CONFIDENTIALITY.title)}
              </h3>
              <p className="mt-8 max-w-reading text-lead text-ground/80">{t(CONFIDENTIALITY.lead)}</p>
            </div>
            <ConfidentialityLock className="mx-auto h-44 w-44 shrink-0 md:h-52 md:w-52" />
          </div>
          <Points intro={CONFIDENTIALITY.listIntro} items={CONFIDENTIALITY.items} tone="dark" />
        </div>
      </div>
    </section>
  );
}
