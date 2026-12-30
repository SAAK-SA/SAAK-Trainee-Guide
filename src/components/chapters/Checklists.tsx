import { useEffect, useMemo, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import type { Localized } from '@/i18n/types';

interface ChecklistItem {
  id: string;
  text: Localized;
}

interface ChecklistDef {
  id: string;
  title: Localized;
  intro: Localized;
  items: ChecklistItem[];
}

/** Three personal checklists — before / during / before completion. */
const CHECKLISTS: ChecklistDef[] = [
  {
    id: 'before',
    title: { en: 'Before you start', ar: 'قبل بدء التدريب' },
    intro: {
      en: 'Little things that make your first day calmer.',
      ar: 'تحضيرات صغيرة تجعل يومك الأول أهدأ.',
    },
    items: [
      { id: 'before-docs', text: { en: 'Prepare required personal documents.', ar: 'جهّز المستندات الشخصية المطلوبة.' } },
      { id: 'before-date', text: { en: 'Confirm your start date with your training coordinator.', ar: 'أكّد تاريخ المباشرة مع منسق التدريب.' } },
      { id: 'before-site', text: { en: 'Check the workplace location and your route.', ar: 'تأكّد من موقع العمل وطريق الوصول.' } },
      { id: 'before-attire', text: { en: 'Prepare appropriate professional attire.', ar: 'جهّز زيًا مهنيًا مناسبًا.' } },
      { id: 'before-reading', text: { en: 'Read this handbook and the work regulations.', ar: 'اقرأ هذا الدليل ولائحة العمل.' } },
      { id: 'before-questions', text: { en: 'Write down the questions you want to ask.', ar: 'دوّن الأسئلة التي ترغب بطرحها.' } },
    ],
  },
  {
    id: 'during',
    title: { en: 'During training', ar: 'أثناء التدريب' },
    intro: {
      en: 'Keep the habits that make a good trainee visible.',
      ar: 'حافظ على العادات التي يلاحظها فريقك.',
    },
    items: [
      { id: 'during-attend', text: { en: 'Attend on time and follow the schedule.', ar: 'الحضور في الوقت ومتابعة الجدول.' } },
      { id: 'during-tasks', text: { en: 'Follow the tasks assigned by your supervisor.', ar: 'الالتزام بالمهام التي يحددها مشرفك.' } },
      { id: 'during-notes', text: { en: 'Keep notes on what you learn each week.', ar: 'دوّن ما تتعلمه أسبوعيًا.' } },
      { id: 'during-ask', text: { en: 'Ask questions early rather than guessing.', ar: 'اطرح الأسئلة مبكرًا بدل التخمين.' } },
      { id: 'during-feedback', text: { en: 'Request feedback regularly and act on it.', ar: 'اطلب التغذية الراجعة بانتظام وطبّقها.' } },
      { id: 'during-respect', text: { en: 'Respect confidentiality and company property.', ar: 'احترام السرية وممتلكات الشركة.' } },
      { id: 'during-safety', text: { en: 'Follow safety instructions in every area.', ar: 'الالتزام بتعليمات السلامة في كل منطقة.' } },
    ],
  },
  {
    id: 'completion',
    title: { en: 'Before you complete', ar: 'قبل انتهاء التدريب' },
    intro: {
      en: 'Finish well — leave nothing hanging.',
      ar: 'أنهِ تدريبك دون خيوط معلّقة.',
    },
    items: [
      { id: 'end-tasks', text: { en: 'Complete all assigned tasks.', ar: 'استكمال جميع المهام الموكلة إليك.' } },
      { id: 'end-review', text: { en: 'Review what you accomplished and learned.', ar: 'راجع ما أنجزت وما تعلمت.' } },
      { id: 'end-feedback', text: { en: 'Use the feedback you received.', ar: 'استفد من التغذية الراجعة التي تلقيتها.' } },
      { id: 'end-return', text: { en: 'Return any assigned equipment or assets.', ar: 'أعد أي عهد أو أجهزة تم تسليمها.' } },
      { id: 'end-procedures', text: { en: 'Complete any required training procedures.', ar: 'استكمل أي إجراءات مطلوبة من جهة التدريب.' } },
      { id: 'end-ack', text: { en: 'Submit your signed acknowledgement.', ar: 'قدّم إقرارك الموقّع.' } },
    ],
  },
];

/** localStorage key — stores a flat set of checked item ids. */
const STORAGE_KEY = 'saak.checklists.v1';

/**
 * Three stacked personal checklists with per-item progress saved to
 * localStorage. Explicitly scoped to the current device — the intro
 * text in the parent chapter calls that out so trainees know nothing is
 * sent to SAAK. A "reset" button clears the whole list.
 */
export function Checklists() {
  const { t } = useLanguage();
  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage once on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const ids = JSON.parse(raw) as string[];
        if (Array.isArray(ids)) setChecked(new Set(ids));
      }
    } catch {
      /* ignore — first-visit or private mode */
    }
    setHydrated(true);
  }, []);

  // Persist on change — but only after hydration, so we don't erase storage on first render
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...checked]));
    } catch {
      /* ignore quota or private-mode failures */
    }
  }, [checked, hydrated]);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const resetAll = () => setChecked(new Set());

  const totals = useMemo(
    () =>
      CHECKLISTS.map((list) => {
        const done = list.items.filter((it) => checked.has(it.id)).length;
        return { id: list.id, done, total: list.items.length };
      }),
    [checked],
  );

  const anyChecked = checked.size > 0;

  return (
    <div className="mt-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <span className="chapter-tag text-navy-900/60">
          {t({ en: 'Saved on this device', ar: 'محفوظ على هذا الجهاز' })}
        </span>
        <button
          type="button"
          onClick={resetAll}
          disabled={!anyChecked}
          className={cn(
            'inline-flex items-center gap-2 rounded-pill border px-4 py-2 text-small transition-colors',
            anyChecked
              ? 'border-navy-900/20 text-navy-900 hover:border-green hover:text-green'
              : 'border-navy-900/10 text-navy-900/30',
          )}
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          {t({ en: 'Reset all', ar: 'إعادة التعيين' })}
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {CHECKLISTS.map((list, idx) => {
          const total = totals[idx];
          const ratio = total.total === 0 ? 0 : total.done / total.total;
          return (
            <section
              key={list.id}
              aria-label={t(list.title)}
              className="group relative flex flex-col gap-5 overflow-hidden rounded-xl border border-navy-900/10 bg-ground p-7 transition-all duration-300 ease-editorial hover:-translate-y-1 hover:border-green/40 hover:shadow-[0_18px_40px_-22px_rgba(5,135,93,0.35)]"
            >
              <span aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-green/10 blur-xl transition-opacity duration-500 group-hover:bg-green/20" />
              <header className="relative">
                <span className="font-mono text-small font-semibold text-green" dir="ltr">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h4 className="mt-1 text-h2 text-navy-900">{t(list.title)}</h4>
                <p className="mt-1 text-small text-navy-900/60">{t(list.intro)}</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-px flex-1 bg-navy-900/10">
                    <div
                      className="h-full origin-left bg-green transition-transform duration-500 ease-editorial"
                      style={{ transform: `scaleX(${ratio})` }}
                    />
                  </div>
                  <span className="font-mono text-label text-navy-900/60" dir="ltr">
                    {total.done}/{total.total}
                  </span>
                </div>
              </header>

              <ul className="flex flex-col gap-2 list-none p-0">
                {list.items.map((item) => {
                  const on = checked.has(item.id);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={on}
                        onClick={() => toggle(item.id)}
                        className={cn(
                          'group flex w-full items-start gap-3 rounded-sm px-2 py-2 text-start transition-colors',
                          'hover:bg-ground-200',
                        )}
                      >
                        <span
                          className={cn(
                            'mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border transition-colors',
                            on ? 'border-green bg-green' : 'border-navy-900/30 bg-transparent group-hover:border-navy-900/60',
                          )}
                          aria-hidden="true"
                        >
                          {on ? <Check className="h-3 w-3 text-ground" strokeWidth={3} /> : null}
                        </span>
                        <span
                          className={cn(
                            'text-small leading-relaxed transition-colors',
                            on ? 'text-navy-900/50 line-through' : 'text-navy-900',
                          )}
                        >
                          {t(item.text)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
