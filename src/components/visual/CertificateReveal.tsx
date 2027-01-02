import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

/**
 * CertificateReveal — a premium completion certificate that settles into
 * view with a green ribbon seal. Illustrative only (does not imply an
 * official certificate is issued). Reduced-motion shows the resting state.
 */
export function CertificateReveal() {
  const { t } = useLanguage();
  const base = import.meta.env.BASE_URL;
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => { if (e[e.length - 1]?.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="mt-12 flex justify-center">
      <div
        className="relative w-full max-w-xl"
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.97)',
          transition: 'opacity 700ms ease-out, transform 700ms cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {/* certificate sheet */}
        <div className="relative overflow-hidden rounded-xl border border-navy-900/15 bg-ground p-10 shadow-[0_30px_70px_-30px_rgba(4,13,28,0.45)]">
          {/* inner frame */}
          <div className="pointer-events-none absolute inset-3 rounded-lg border border-green/25" />
          <div className="relative flex flex-col items-center text-center">
            <img src={`${base}images/saak-wordmark.webp`} alt={t({ en: 'SAAK International', ar: 'ساك الدولية' })} className="h-9 w-auto" />
            <p className="mt-8 chapter-tag text-green">{t({ en: 'Certificate of', ar: 'شهادة' })}</p>
            <h4 className="mt-2 font-sans text-[1.9rem] font-bold text-navy-900">{t({ en: 'Training Completion', ar: 'إتمام التدريب' })}</h4>
            <p className="mt-6 text-small text-navy-900/60">{t({ en: 'Awarded on successful completion of the SAAK training programme.', ar: 'تُمنح عند إتمام برنامج التدريب في ساك بنجاح.' })}</p>
            <span aria-hidden="true" className="mt-8 h-px w-40 bg-navy-900/20" />
            <p className="mt-2 text-small text-navy-900/50">{t({ en: 'Trainee name', ar: 'اسم المتدرب' })}</p>
          </div>
        </div>

        {/* ribbon seal */}
        <div
          className="absolute -bottom-5 flex flex-col items-center ltr:right-10 rtl:left-10"
          style={{ opacity: shown ? 1 : 0, transform: shown ? 'translateY(0)' : 'translateY(-16px)', transition: 'opacity 500ms ease 500ms, transform 600ms cubic-bezier(0.34,1.56,0.64,1) 500ms' }}
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green text-ground shadow-lg ring-4 ring-ground">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <div className="mt-[-4px] flex gap-1">
            <span className="h-7 w-3 bg-green" style={{ clipPath: 'polygon(0 0,100% 0,100% 100%,50% 70%,0 100%)' }} />
            <span className="h-7 w-3 bg-green/80" style={{ clipPath: 'polygon(0 0,100% 0,100% 100%,50% 70%,0 100%)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
