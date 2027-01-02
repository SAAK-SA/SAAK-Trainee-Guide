import { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, FileText, Send } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { ACKNOWLEDGEMENT, COMPLETION, CONTACT } from '@/data/content';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { cn } from '@/lib/cn';
import { SignalField } from '@/components/visual/SignalField';
import { CircuitPattern } from '@/components/visual/CircuitPattern';
import { CertificateReveal } from '@/components/visual/CertificateReveal';
import { Points, Facts } from './Beats';

const chapter = CHAPTERS[5];

/**
 * Where the trainee's acknowledgement is sent — kept identical to the
 * production endpoint so submissions during the redesign preview still
 * land in the same Google Sheet.
 */
const FORM_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbyKZzVcOFKx_eHuXEC5NuLBLdHuDxLy36_5sYarG0a5GobXcxE6m6yKpKr2M-lVn2si/exec';

const REGULATIONS_URL = 'work-regulations.pdf';

type Status = 'idle' | 'submitting' | 'success' | 'error';

/**
 * Chapter 06 — Training Completion & Resources.
 *
 * Three stops:
 *   - COMPLETION   : the five things to do before your training ends.
 *   - CONTACT      : the training coordinator — real name, phone, email.
 *   - ACKNOWLEDGEMENT : the Google Sheets form the production site uses,
 *                       with the exact same endpoint and payload.
 */
export function Chapter06Completion() {
  const { t, locale, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const [fullName, setFullName] = useState('');
  const [period, setPeriod] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim() || !period.trim() || !consent) {
      setStatus('error');
      setErrorMessage(t(ACKNOWLEDGEMENT.requiredFields));
      return;
    }
    if (!FORM_ENDPOINT) {
      setStatus('error');
      setErrorMessage(t(ACKNOWLEDGEMENT.errorNotConfigured));
      return;
    }

    const payload = new URLSearchParams({
      fullName,
      trainingPeriod: period,
      consent: String(consent),
      language: locale,
      submittedAt: new Date().toISOString(),
    });

    try {
      setStatus('submitting');
      setErrorMessage('');
      await fetch(FORM_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage(t(ACKNOWLEDGEMENT.errorGeneric));
    }
  };

  const regulationsHref = `${import.meta.env.BASE_URL}${REGULATIONS_URL}`;

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-ground"
    >
      {/* HERO — celebratory signal plate (the closing moment) */}
      <div data-nav-tone="dark"
        className="relative flex min-h-[72svh] w-full items-center overflow-hidden bg-navy-950 text-ground on-dark">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(1100px 700px at 65% 25%, #0A2342 0%, #06142A 55%, #040E1C 100%)' }} />
        <SignalField className="absolute inset-0 -z-10 opacity-60" color="#2C5490" pulseColor="#05875D" density={26000} />
        <div className="shell relative z-10 py-24">
          <p className="inline-flex items-center gap-3 text-label uppercase text-ground/65">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(REDESIGN_UI.productName)}</span>
            <span aria-hidden="true">·</span>
            <span>{t({ en: 'Chapter Six', ar: 'الفصل السادس' })}</span>
          </p>

          <h2
            id={`${chapter.id}-title`}
            className="mt-6 max-w-4xl font-sans font-bold text-ground"
            style={{ fontSize: 'clamp(2.6rem, 6.5vw, 5rem)', letterSpacing: '-0.028em', lineHeight: 1 }}
          >
            {t({ en: 'Completion &', ar: 'إتمام التدريب' })}{' '}
            <span className="text-green">{t({ en: 'resources.', ar: 'والموارد.' })}</span>
          </h2>

          <p className="mt-8 max-w-reading text-lead text-ground/80">
            {t({
              en: 'Finish well, take the experience with you, and sign the acknowledgement that closes your training with SAAK.',
              ar: 'أنهِ تدريبك باقتدار، خذ التجربة معك، ووقّع الإقرار الذي يُنهي فترتك في ساك.',
            })}
          </p>

          <a
            href={`#${chapter.id}-closing`}
            className="mt-10 inline-flex items-center gap-3 rounded-pill bg-green px-7 py-3.5 text-small font-semibold text-ground transition-transform duration-base ease-editorial hover:-translate-y-0.5"
          >
            {t({ en: 'Read closing steps', ar: 'ابدأ خطوات الإنهاء' })}
          </a>
        </div>
      </div>

      {/* COMPLETION — closing steps */}
      <div id={`${chapter.id}-closing`} className="bg-ground-200 pb-20 pt-20">
        <div className="shell">
          <span className="chapter-tag">{t(COMPLETION.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">{t(COMPLETION.title)}</h3>
          <span className="hair mt-8" />
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">{t(COMPLETION.lead)}</p>
          <CertificateReveal />
          <Points intro={COMPLETION.listIntro} items={COMPLETION.items} />
        </div>
      </div>

      {/* CONTACT */}
      <div id={`${chapter.id}-contact`} className="relative overflow-hidden bg-ground pb-20 pt-20">
        <CircuitPattern className="absolute inset-y-0 end-0 -z-0 h-full w-[36%] opacity-60" color="#193D70" opacity={0.12} />
        <div className="shell relative">
          <span className="chapter-tag">{t(CONTACT.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">{t(CONTACT.title)}</h3>
          <span className="hair mt-8" />
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">{t(CONTACT.lead)}</p>
          <div className="mt-10 max-w-3xl rounded-md bg-ground-200/60 p-8">
            <span className="chapter-tag text-green">{t(CONTACT.cardLabel)}</span>
            <div className="mt-6">
              <Facts rows={CONTACT.rows} />
            </div>
          </div>
        </div>
      </div>

      {/* ACKNOWLEDGEMENT */}
      <div id={`${chapter.id}-ack`} className="bg-ground pb-28 pt-20">
        <div className="shell">
          <span className="chapter-tag">{t(ACKNOWLEDGEMENT.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">{t(ACKNOWLEDGEMENT.title)}</h3>
          <span className="hair mt-8" />

          <p className="mt-10 max-w-reading text-lead text-navy-900/75">
            {t(ACKNOWLEDGEMENT.statement)}
          </p>

          {status === 'success' ? (
            <div className="mt-16 max-w-reading">
              <span
                className="inline-flex h-12 w-12 items-center justify-center rounded-pill bg-green text-ground"
                aria-hidden="true"
              >
                <Check className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <h4 className="mt-6 text-h1 text-navy-900">{t(ACKNOWLEDGEMENT.successTitle)}</h4>
              <p className="mt-4 text-lead text-navy-900/70">{t(ACKNOWLEDGEMENT.successBody)}</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-16 max-w-reading">
              <aside className="flex items-start justify-between gap-6 border-t border-navy-900/15 py-6">
                <div className="flex items-start gap-4">
                  <FileText className="mt-1 h-5 w-5 shrink-0 text-green" strokeWidth={1.8} aria-hidden="true" />
                  <div>
                    <p className="text-small font-semibold text-navy-900">
                      {t(ACKNOWLEDGEMENT.regulationsLabel)}
                    </p>
                    <p className="mt-1 text-small text-navy-900/60">
                      {t(ACKNOWLEDGEMENT.regulationsHint)}
                    </p>
                  </div>
                </div>
                <a
                  href={regulationsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-pill border border-navy-900/20 px-5 py-2.5 text-small font-semibold text-navy-900 transition-colors hover:border-green hover:text-green"
                >
                  {t(ACKNOWLEDGEMENT.regulationsAction)}
                  <ArrowIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </a>
              </aside>

              <fieldset className="mt-10 grid gap-8 md:grid-cols-2">
                <legend className="sr-only">{t(ACKNOWLEDGEMENT.informationLabel)}</legend>
                <Field
                  label={t(ACKNOWLEDGEMENT.fullNameLabel)}
                  placeholder={t(ACKNOWLEDGEMENT.fullNamePlaceholder)}
                  value={fullName}
                  onChange={setFullName}
                />
                <Field
                  label={t(ACKNOWLEDGEMENT.periodLabel)}
                  placeholder={t(ACKNOWLEDGEMENT.periodPlaceholder)}
                  value={period}
                  onChange={setPeriod}
                />
              </fieldset>

              <label className="mt-10 flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-1 h-5 w-5 shrink-0"
                  style={{ accentColor: 'var(--saak-green)' }}
                />
                <span className="text-small text-navy-900">{t(ACKNOWLEDGEMENT.consent)}</span>
              </label>

              {status === 'error' && errorMessage ? (
                <p role="alert" className="mt-4 text-small text-red-700">
                  {errorMessage}
                </p>
              ) : null}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === 'submitting' || !consent}
                  className={cn(
                    'group inline-flex items-center gap-3 rounded-pill bg-navy-900 px-7 py-3.5 text-small font-semibold text-ground transition-transform duration-base ease-editorial',
                    status === 'submitting' || !consent
                      ? 'cursor-not-allowed opacity-40'
                      : 'hover:-translate-y-0.5',
                  )}
                >
                  {status === 'submitting'
                    ? t(ACKNOWLEDGEMENT.submitting)
                    : t(ACKNOWLEDGEMENT.submit)}
                  <Send className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            </form>
          )}

          {/* Handbook footer */}
          <div className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-navy-900/10 pt-6 text-small text-navy-900/60">
            <span>© {new Date().getFullYear()} {t(REDESIGN_UI.brandName)}</span>
            <span className="chapter-tag" dir="ltr">
              {t(REDESIGN_UI.productName)} · v2 preview
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="chapter-tag">{label}</span>
      <input
        type="text"
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border-b border-navy-900/25 bg-transparent py-2 text-lead text-navy-900 placeholder:text-navy-900/30 transition-colors focus:border-green focus:outline-none"
      />
    </label>
  );
}
