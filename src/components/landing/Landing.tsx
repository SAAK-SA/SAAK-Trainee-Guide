import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '@/i18n/LanguageContext';
import { REDESIGN_UI } from '@/data/chapters';
import { CircuitPattern } from '@/components/visual/CircuitPattern';

gsap.registerPlugin(ScrollTrigger);

interface LandingProps {
  onStart: () => void;
  onOpenIndex: () => void;
}

/**
 * Landing — Version 3.
 *
 * Opening scene: the real SAAK International facility, full-bleed and
 * cinematic, introducing the trainee to their actual workplace. A slow
 * Ken Burns push + a light parallax on scroll; a navy gradient keeps the
 * headline legible; subtle circuit traces sign the lower edge. No stock
 * circuit board, no decorative "VOL 03 / handbook" labels, no marquee.
 */
export function Landing({ onStart, onOpenIndex }: LandingProps) {
  const { t } = useLanguage();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));
    if (titleRef.current) {
      requestAnimationFrame(() => {
        titleRef.current!.dataset.state = 'in';
      });
    }
  }, []);

  // Light parallax lift on the facility photo as the reader scrolls away.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches || !bgRef.current || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 12,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current!, start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      data-nav-tone="dark"
      aria-labelledby="landing-title"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-navy-950 text-ground on-dark"
    >
      {/* 1. Full-bleed SAAK facility */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          ref={bgRef}
          src={`${import.meta.env.BASE_URL}images/saak-entrance.webp`}
          alt={t({ en: 'SAAK International facility', ar: 'مقرّ ساك الدولية' })}
          loading="eager"
          className="absolute inset-0 h-[112%] w-full animate-ken-burns object-cover"
          style={{ objectPosition: 'center 38%' }}
        />
      </div>

      {/* 2. Navy gradient for legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(4,13,28,0.55) 0%, rgba(4,13,28,0.35) 35%, rgba(4,13,28,0.78) 100%)',
        }}
      />
      {/* 3. Circuit trace signature, lower edge only */}
      <CircuitPattern className="absolute inset-x-0 bottom-0 -z-10 h-[32vh] w-full opacity-70" color="#05875D" opacity={0.22} />

      {/* 4. Content */}
      <div className="shell relative z-10 flex flex-1 flex-col justify-center pt-[calc(var(--nav-height)+16px)] pb-[90px]">
        <div
          className="transition-all duration-700 ease-editorial"
          style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(-10px)' }}
        >
          <p className="inline-flex items-center gap-3 text-label uppercase text-ground/75">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(REDESIGN_UI.brandName)}</span>
            <span aria-hidden="true">·</span>
            <span>{t({ en: 'Trainee Handbook', ar: 'دليل المتدرب' })}</span>
          </p>
        </div>

        <h1 id="landing-title" ref={titleRef} className="landing-title-v3 mt-5 text-ground" data-state="out">
          <span className="line">{t({ en: 'Welcome to', ar: 'مرحبًا بك في' })}</span>
          <span className="line relative text-green">{t({ en: 'SAAK', ar: 'ساك' })}</span>
        </h1>

        <div
          className="transition-all duration-700 ease-editorial"
          style={{ opacity: mounted ? 1 : 0, transform: mounted ? 'translateY(0)' : 'translateY(16px)', transitionDelay: '600ms' }}
        >
          <p className="mt-6 max-w-xl text-lead text-ground/85">
            {t({
              en: 'Discover your workplace and explore the stages of your training journey at SAAK International.',
              ar: 'تعرّف على بيئة العمل، واستكشف مراحل رحلتك التدريبية في ساك الدولية.',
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
              className="inline-flex items-center gap-3 rounded-pill border border-ground/30 bg-transparent px-8 py-4 text-small font-semibold text-ground transition-all hover:border-green hover:bg-green/10 hover:text-green"
            >
              {t(REDESIGN_UI.exploreContents)}
            </button>
          </div>
        </div>
      </div>

      {/* 5. Scroll affordance */}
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
