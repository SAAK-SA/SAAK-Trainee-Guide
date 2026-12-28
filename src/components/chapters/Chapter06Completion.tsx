import { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, FileText, Send } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { ACKNOWLEDGEMENT } from '@/data/content';
import { REDESIGN_UI } from '@/data/chapters';
import { cn } from '@/lib/cn';

/**
 * Where the trainee's acknowledgement is sent — kept identical to the
 * production endpoint in src/components/sections/Acknowledgement.tsx so
 * form submissions during redesign preview still land in the same
 * Google Sheet.
 */
const FORM_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbyKZzVcOFKx_eHuXEC5NuLBLdHuDxLy36_5sYarG0a5GobXcxE6m6yKpKr2M-lVn2si/exec';

const REGULATIONS_URL = 'work-regulations.pdf';

type Status = 'idle' | 'submitting' | 'success' | 'error';

/**
 * Chapter 06 — Completion & Resources.
 *
 * Editorial variant of the production Acknowledgement form. Same Google
 * Apps Script endpoint, same bilingual copy, same regulations link —
 * restyled with the redesign's ivory/navy/green palette.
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
      // Apps Script Web Apps don't return CORS headers; no-cors lets
      // the POST land without letting us read the response.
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
      id="completion"
      aria-labelledby="completion-title"
      className="relative w-full bg-ground"
    >
      <div className="shell py-[var(--space-chapter)]">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="chapter-tag">{t({ en: 'CHAPTER 06', ar: 'الفصل ٠٦' })}</p>
            <h2
              id="completion-title"
              className="mt-4 text-display text-navy-900"
            >
              {t({
                en: 'Completion & Resources.',
                ar: 'إتمام التدريب والموارد.',
              })}
            </h2>
          </div>
          <span className="chapter-tag hidden md:block" aria-hidden="true" dir="ltr">
            06 / 06
          </span>
        </div>

        <span className="hair mt-10" />

        <p className="mt-10 max-w-reading text-lead text-navy-900/70">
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
            <h3 className="mt-6 text-h1 text-navy-900">
              {t(ACKNOWLEDGEMENT.successTitle)}
            </h3>
            <p className="mt-4 text-lead text-navy-900/70">
              {t(ACKNOWLEDGEMENT.successBody)}
            </p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-16 max-w-reading">
            {/* Work regulations — always visible above the fields */}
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
              <legend className="sr-only">
                {t(ACKNOWLEDGEMENT.informationLabel)}
              </legend>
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
              <span className="text-small text-navy-900">
                {t(ACKNOWLEDGEMENT.consent)}
              </span>
            </label>

            {status === 'error' && errorMessage ? (
              <p role="alert" className="mt-4 text-small text-red-700">
                {errorMessage}
              </p>
            ) : null}

            <div className="mt-8 flex items-center gap-3">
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
              <span className="chapter-tag">
                {t({ en: 'POWERED BY GOOGLE SHEETS', ar: 'يُرسَل إلى Google Sheets' })}
              </span>
            </div>
          </form>
        )}

        {/* End-of-handbook footer meta */}
        <div className="mt-24 flex items-center justify-between border-t border-navy-900/10 pt-6 text-small text-navy-900/60">
          <span>© {new Date().getFullYear()} {t(REDESIGN_UI.brandName)}</span>
          <span className="chapter-tag" dir="ltr">
            {t(REDESIGN_UI.productName)} · v2 preview
          </span>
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
