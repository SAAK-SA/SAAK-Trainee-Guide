import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { REDESIGN_UI } from '@/data/chapters';
import { SignalField } from '@/components/visual/SignalField';
import { Marquee } from '@/components/magic/Marquee';
import { BorderBeam } from '@/components/magic/BorderBeam';

interface LandingProps {
  onStart: () => void;
  onOpenIndex: () => void;
}

/**
 * Landing — Version 3 (elite).
 *
 * A "living circuit board" opening:
 *   - Deep gradient canvas (black → industrial navy).
 *   - SignalField: animated node/trace network with light pulses that
 *     travel like signals and lean toward the cursor.
 *   - A floating holographic PCB card that tilts in 3D with the mouse.
 *   - Kinetic headline that reveals per-line with a clip mask.
 *   - Keyword marquee + a scroll indicator that pulses like a signal.
 *
 * Everything is brand-locked (navy + green), motion-reduced-safe, and
 * GPU-light (one canvas, CSS transforms).
 */
export function Landing({ onStart, onOpenIndex }: LandingProps) {
  const { t } = useLanguage();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));
    if (titleRef.current) {
      requestAnimationFrame(() => {
        titleRef.current!.dataset.state = 'in';
      });
    }
  }, []);

  // 3D tilt on the floating card following the cursor.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;
    const card = cardRef.current;
    if (!card) return;
    const onMove = (e: PointerEvent) => {
      const r = card.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / (window.innerWidth / 2);
      const dy = (e.clientY - cy) / (window.innerHeight / 2);
      card.style.transform = `perspective(1200px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) translateZ(0)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <section
      id="top"
      data-nav-tone="dark"
      aria-labelledby="landing-title"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden text-ground on-dark"
      style={{ background: 'radial-gradient(1200px 800px at 70% 20%, #0A1F3B 0%, #05101F 55%, #03080F 100%)' }}
    >
      {/* 1. Living circuit field */}
      <SignalField className="absolute inset-0 -z-10" color="#2C5490" pulseColor="#05875D" />

      {/* 2. Vignette for text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: 'radial-gradient(900px 600px at 25% 45%, rgba(3,8,15,0.75), transparent 75%)' }}
      />

      {/* 3. Side vertical label */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-6 z-10 hidden items-center lg:flex">
        <span
          className="chapter-tag text-ground/45"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', letterSpacing: '0.3em' }}
          dir="ltr"
        >
          DIGITAL HANDBOOK · VOL 03 · 2026
        </span>
      </div>

      {/* 4. Content grid */}
      <div className="shell relative z-10 grid flex-1 items-center gap-10 pt-[calc(var(--nav-height)+16px)] pb-[150px] lg:grid-cols-12">
        {/* Text column */}
        <div className="lg:col-span-7">
          <div
            className="transition-all duration-700 ease-editorial"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(-10px)' }}
          >
            <p className="inline-flex items-center gap-3 text-label uppercase text-ground/70">
              <span className="inline-block h-px w-10 bg-green" />
              <span>{t(REDESIGN_UI.brandName)}</span>
              <span aria-hidden="true">·</span>
              <span dir="ltr">Interactive training journey</span>
            </p>
          </div>

          <h1 id="landing-title" ref={titleRef} className="landing-title-v3 mt-5 text-ground" data-state="out">
            <span className="line">{t({ en: 'Welcome to', ar: 'مرحباً بك' })}</span>
            <span className="line relative text-green">
              {t({ en: 'SAAK', ar: 'في ساك' })}
            </span>
          </h1>

          <div
            className="transition-all duration-700 ease-editorial"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(16px)', transitionDelay: '650ms' }}
          >
            <p className="mt-6 max-w-xl text-lead text-ground/85">
              {t({
                en: 'A guided journey through the people, places and processes that make up SAAK International — from your first day to your completion certificate.',
                ar: 'رحلة موجّهة عبر الأشخاص والأماكن والعمليات التي تُشكّل ساك الدولية — من يومك الأول حتى شهادة إتمام التدريب.',
              })}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStart}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-pill bg-green px-8 py-4 text-small font-semibold text-ground transition-transform duration-base ease-editorial hover:-translate-y-0.5"
              >
                <span className="relative z-10">{t(REDESIGN_UI.startJourney)}</span>
                <ArrowDown className="relative z-10 h-4 w-4 rotate-[-90deg] transition-transform group-hover:translate-x-1" strokeWidth={1.8} />
                <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-white/20 transition-transform duration-500 ease-editorial group-hover:scale-x-100" />
              </button>
              <button
                type="button"
                onClick={onOpenIndex}
                className="inline-flex items-center gap-3 rounded-pill border border-ground/25 bg-transparent px-8 py-4 text-small font-semibold text-ground transition-all hover:border-green hover:bg-green/10 hover:text-green"
              >
                {t(REDESIGN_UI.exploreContents)}
              </button>
            </div>

            <dl className="mt-8 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-5">
              <div>
                <dt className="chapter-tag text-ground/55">{t({ en: 'Chapters', ar: 'الفصول' })}</dt>
                <dd className="v3-stat-num mt-2 text-ground" dir="ltr">06</dd>
              </div>
              <div>
                <dt className="chapter-tag text-ground/55">{t({ en: 'Languages', ar: 'اللغات' })}</dt>
                <dd className="v3-stat-num mt-2 text-ground" dir="ltr">02</dd>
              </div>
              <div>
                <dt className="chapter-tag text-ground/55">{t({ en: 'Duration', ar: 'المدة' })}</dt>
                <dd className="v3-stat-num mt-2 text-ground" dir="ltr">
                  ~15<span className="text-[0.4em] align-baseline text-ground/60">&nbsp;MIN</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Floating holographic PCB card */}
        <div className="hidden lg:col-span-5 lg:block">
          <div
            className="transition-all duration-1000 ease-editorial"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(40px)', transitionDelay: '400ms' }}
          >
            <div
              ref={cardRef}
              className="relative mx-auto aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-xl border border-white/15 shadow-2xl"
              style={{ transformStyle: 'preserve-3d', transition: 'transform 300ms ease-out', willChange: 'transform' }}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/saak-pcb-work.webp`}
                alt=""
                aria-hidden="true"
                loading="eager"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ filter: 'contrast(1.08) saturate(1.05)' }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(5,135,93,0.25) 0%, rgba(4,13,28,0.15) 40%, rgba(4,13,28,0.75) 100%)' }}
              />
              <BorderBeam size={120} duration={8} colorFrom="#05875D" colorTo="#19D084" borderWidth={1.5} />
              {/* Holographic label */}
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="chapter-tag text-green">{t({ en: 'SAAK · Precision electronics', ar: 'ساك · إلكترونيات دقيقة' })}</p>
                <p className="mt-2 font-mono text-small text-ground/90" dir="ltr">PCB · ASSEMBLY · QA</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Keyword ribbon */}
      <div className="absolute inset-x-0 bottom-24 z-10 border-y border-white/10 bg-black/25 py-3 backdrop-blur-sm">
        <Marquee pauseOnHover repeat={6} className="[--marquee-duration:42s]">
          {[
            { en: 'Precision Electronics', ar: 'إلكترونيات دقيقة' },
            { en: 'Innovation', ar: 'الابتكار' },
            { en: 'Quality', ar: 'الجودة' },
            { en: 'Integrity', ar: 'النزاهة' },
            { en: 'Commitment', ar: 'الالتزام' },
            { en: 'Engineering Excellence', ar: 'تميّز هندسي' },
            { en: 'Saudi Industry', ar: 'صناعة سعودية' },
            { en: 'Design · Manufacturing · Assembly', ar: 'تصميم · تصنيع · تجميع' },
          ].map((kw, i) => (
            <span key={i} className="inline-flex items-center gap-4 text-small font-medium text-ground/80">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-green" />
              <span className="whitespace-nowrap">{t(kw)}</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* 6. Scroll affordance */}
      <a
        href="#welcome"
        aria-label={t({ en: 'Scroll to first chapter', ar: 'انتقل للفصل الأول' })}
        className="absolute inset-x-0 bottom-6 z-10 mx-auto flex w-max flex-col items-center gap-1 text-small text-ground/70 transition-colors hover:text-green"
      >
        <span className="chapter-tag text-ground/60">{t({ en: 'SCROLL', ar: 'مرّر' })}</span>
        <span className="relative mt-2 h-8 w-px bg-ground/20">
          <span className="absolute inset-x-0 top-0 h-3 bg-green animate-scroll-indicator" />
        </span>
      </a>
    </section>
  );
}
