import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { cn } from '@/lib/cn';
import { SignalField } from '@/components/visual/SignalField';
import { CircuitPattern } from '@/components/visual/CircuitPattern';
import { TraineePortal } from '@/components/visual/TraineePortal';
import { Checklists } from './Checklists';
import type { Localized } from '@/i18n/types';

const chapter = CHAPTERS[4];

interface FaqItem {
  id: string;
  question: Localized;
  answer: Localized;
}

/**
 * Chapter 05 — Training Management (practical).
 *
 * No portal / plan / evaluation features are claimed — those remain in
 * docs/CONTENT-REVIEW.md pending departmental confirmation. Instead,
 * this chapter is the practical companion the trainee reaches for day
 * to day: three persistent checklists (before / during / before
 * completing), and the "What should I do if…" FAQ drawn from everyday
 * situations every trainee hits.
 *
 * Every answer here points the trainee to their supervisor or the
 * training-coordinator contact (CONTACT), never to an invented policy.
 */
export function Chapter05Management() {
  const { t } = useLanguage();

  // Each answer asks the trainee to do the sensible, obvious thing and
  // speak to their coordinator rather than inventing a policy figure.
  const faqs: FaqItem[] = [
    {
      id: 'faq-absent',
      question: { en: 'I cannot attend training today.', ar: 'لن أتمكن من حضور التدريب اليوم.' },
      answer: {
        en: 'Notify your training supervisor as soon as you know. Follow the absence procedure they advise and keep a record of any supporting document.',
        ar: 'أبلغ مشرف التدريب فور معرفتك بذلك، والتزم بآلية الاعتذار التي يحددها، واحتفظ بأي مستند مؤيّد.',
      },
    },
    {
      id: 'faq-late',
      question: { en: 'I will arrive late.', ar: 'سأتأخر عن موعد الحضور.' },
      answer: {
        en: 'Message your supervisor before the official start of your day, give an honest estimate of when you will arrive, and go straight to them when you are on site.',
        ar: 'أرسل رسالة لمشرفك قبل بداية الدوام الرسمي، وأخبره بوقت وصولك المتوقع، واذهب إليه مباشرة عند وصولك.',
      },
    },
    {
      id: 'faq-badge',
      question: { en: 'I lost my ID badge.', ar: 'فقدت بطاقتي التعريفية.' },
      answer: {
        en: 'Tell your supervisor or the training coordinator the same day. Do not share your badge with anyone and do not enter restricted areas without an active badge.',
        ar: 'أبلغ المشرف أو منسق التدريب في اليوم نفسه. لا تشارك بطاقتك مع أي شخص، ولا تدخل المناطق المقيّدة بدون بطاقة فعّالة.',
      },
    },
    {
      id: 'faq-task',
      question: { en: 'I do not understand an assigned task.', ar: 'لم أفهم المهمة المسندة إليَّ.' },
      answer: {
        en: 'Ask early rather than late. Write down your question, then speak to your supervisor — unclear instructions are usually faster to fix than a half-done task.',
        ar: 'اسأل مبكرًا لا متأخرًا. دوّن سؤالك وتحدث إلى مشرفك — توضيح التعليمات أسرع عادة من إعادة عمل غير مكتمل.',
      },
    },
    {
      id: 'faq-damage',
      question: {
        en: 'I accidentally damaged equipment.',
        ar: 'تسببت دون قصد بعطل في معدّات.',
      },
      answer: {
        en: 'Report it to your supervisor immediately. Honest, fast reporting lets the team fix the problem before it grows and avoids any safety consequence.',
        ar: 'أبلغ مشرفك فورًا. الإبلاغ الصادق والسريع يحتوي المشكلة قبل تفاقمها، ويحمي بيئة العمل.',
      },
    },
    {
      id: 'faq-unsafe',
      question: { en: 'I notice an unsafe situation.', ar: 'لاحظت وضعًا غير آمن.' },
      answer: {
        en: 'Do not try to fix it yourself. Tell the safety team or your supervisor straight away. The faster it is reported, the safer everyone stays.',
        ar: 'لا تحاول معالجته بنفسك. أبلغ فريق السلامة أو مشرفك فورًا. السرعة في الإبلاغ هي ما يحمي الجميع.',
      },
    },
  ];

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-ground"
    >
      {/* HERO — compact light plate + signal accent */}
      <div className="relative flex min-h-[62svh] w-full items-center overflow-hidden bg-ground-200">
        <SignalField className="absolute inset-0 -z-10 opacity-50" color="#193D70" pulseColor="#05875D" density={30000} />
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(900px 540px at 30% 50%, rgba(242,245,247,0) 0%, rgba(242,245,247,0.6) 70%, #F2F5F7 100%)' }} />
        <div className="shell relative z-10 py-24">
          <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/60">
            <span className="inline-block h-px w-10 bg-green" />
            <span>{t(REDESIGN_UI.productName)}</span>
            <span aria-hidden="true">·</span>
            <span>{t({ en: 'Chapter Five', ar: 'الفصل الخامس' })}</span>
          </p>

          <h2
            id={`${chapter.id}-title`}
            className="mt-6 max-w-4xl font-sans font-bold text-navy-900"
            style={{ fontSize: 'clamp(2.6rem, 6.5vw, 5rem)', letterSpacing: '-0.028em', lineHeight: 1 }}
          >
            {t({ en: 'Practical', ar: 'الدليل' })}{' '}
            <span className="text-green">{t({ en: 'guide.', ar: 'العملي.' })}</span>
          </h2>

          <p className="mt-8 max-w-reading text-lead text-navy-900/75">
            {t({
              en: 'The day-to-day handbook: a checklist for every phase of your training, and plain answers to the questions trainees actually ask.',
              ar: 'المرجع اليومي: قوائم تحقق لكل مرحلة من تدريبك، وإجابات واضحة على الأسئلة التي يسألها المتدربون فعلًا.',
            })}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`#${chapter.id}-checklists`}
              className="rounded-pill bg-green px-6 py-3 text-small font-semibold text-ground transition-transform hover:-translate-y-0.5"
            >
              {t({ en: 'Open checklists', ar: 'افتح قوائم التحقق' })}
            </a>
            <a
              href={`#${chapter.id}-faq`}
              className="rounded-pill border border-navy-900/20 bg-ground/70 px-6 py-3 text-small font-semibold text-navy-900 backdrop-blur-sm transition-colors hover:border-green hover:text-green"
            >
              {t({ en: 'What should I do if…', ar: 'ماذا أفعل إذا…' })}
            </a>
          </div>
        </div>
      </div>

      {/* CHECKLISTS */}
      <div id={`${chapter.id}-checklists`} className="bg-ground-200 pb-20 pt-20">
        <div className="shell">
          <span className="chapter-tag">{t({ en: 'Section · Checklists', ar: 'القسم · قوائم التحقق' })}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">
            {t({
              en: 'Three checklists for your training.',
              ar: 'ثلاث قوائم ترافق تدريبك.',
            })}
          </h3>
          <span className="hair mt-8" />
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">
            {t({
              en: 'Your progress on these checklists is saved only on this device — nothing is sent to SAAK. They are a personal companion, not an evaluation record.',
              ar: 'تُحفَظ خطواتك في هذه القوائم على جهازك فقط — ولا تُرسَل إلى ساك. هي رفيق شخصي لا سجل تقييم.',
            })}
          </p>

          <Checklists />
        </div>
      </div>

      {/* TRAINEE PORTAL */}
      <div id={`${chapter.id}-portal`} className="bg-ground pb-24 pt-20">
        <div className="shell">
          <span className="chapter-tag">{t({ en: 'Section · Trainee Portal', ar: 'القسم · بوابة المتدرب' })}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">
            {t({ en: 'Everything in one portal.', ar: 'كل شيء في بوابة واحدة.' })}
          </h3>
          <span className="hair mt-8" />
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">
            {t({
              en: 'The trainee portal is where you follow your plan, submit reports and stay in touch. Explore its sections below.',
              ar: 'بوابة المتدرب هي مكان متابعة خطتك، ورفع تقاريرك، والبقاء على تواصل. استعرض أقسامها أدناه.',
            })}
          </p>
          <TraineePortal />
        </div>
      </div>

      {/* FAQ — What should I do if */}
      <div id={`${chapter.id}-faq`} className="relative overflow-hidden bg-ground pb-28 pt-20">
        <CircuitPattern className="absolute inset-y-0 end-0 -z-0 h-full w-[36%] opacity-60" color="#05875D" opacity={0.12} />
        <div className="shell relative">
          <span className="chapter-tag">{t({ en: 'Section · Practical Q&A', ar: 'القسم · أسئلة عملية' })}</span>
          <h3 className="mt-4 max-w-reading text-h1 text-navy-900">
            {t({ en: 'What should I do if…', ar: 'ماذا أفعل إذا…' })}
          </h3>
          <span className="hair mt-8" />
          <p className="mt-8 max-w-reading text-lead text-navy-900/75">
            {t({
              en: 'Twelve everyday situations with plain, practical answers. When in doubt, speak to your supervisor — the right step is almost always the honest one.',
              ar: 'اثنتا عشرة حالة يومية بإجابات واضحة وعملية. عند الشك، تحدّث مع مشرفك — الخطوة الصحيحة غالبًا ما تكون الصادقة.',
            })}
          </p>

          <ul className="mt-10 flex flex-col gap-2 list-none p-0">
            {faqs.map((faq) => (
              <FaqRow key={faq.id} item={faq} />
            ))}
          </ul>
        </div>
      </div>

    </section>
  );
}

/** Accordion row for a single Q&A. Keyboard + screen-reader accessible. */
function FaqRow({ item }: { item: FaqItem }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const panelId = `${item.id}-panel`;
  return (
    <li className={cn(
      'overflow-hidden rounded-xl border bg-ground transition-all duration-300',
      open ? 'border-green/40 shadow-[0_18px_40px_-24px_rgba(5,135,93,0.4)]' : 'border-navy-900/10 hover:border-green/30',
    )}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start transition-colors hover:bg-ground-200/50"
      >
        <span className="text-h3 text-navy-900">{t(item.question)}</span>
        <span
          className={cn(
            'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300',
            open ? 'bg-green text-ground' : 'bg-green/10 text-green',
          )}
          aria-hidden="true"
        >
          {open ? <Minus className="h-5 w-5" strokeWidth={1.8} /> : <Plus className="h-5 w-5" strokeWidth={1.8} />}
        </span>
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="px-6 pb-6 pt-0"
      >
        <p className="max-w-reading text-lead text-navy-900/75">{t(item.answer)}</p>
      </div>
    </li>
  );
}
