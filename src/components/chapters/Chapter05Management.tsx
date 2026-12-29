import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { cn } from '@/lib/cn';
import { HeroSlot } from '@/r3f/HeroSlot';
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
  const { t, isRTL } = useLanguage();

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
      id: 'faq-tech',
      question: { en: 'I have a technical problem.', ar: 'أواجه مشكلة تقنية.' },
      answer: {
        en: 'Describe the issue to your supervisor first; they decide whether to escalate to IT. Note what you were doing when the problem appeared — it helps the fix.',
        ar: 'اشرح المشكلة لمشرفك أولًا ليقرر هل يحيلها لتقنية المعلومات، ودوّن ما كنت تقوم به عند ظهورها فذلك يساعد في الحل.',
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
      id: 'faq-done',
      question: { en: 'I finished my tasks early.', ar: 'أنهيت مهامي مبكرًا.' },
      answer: {
        en: 'Tell your supervisor and ask for the next piece of work. Use any spare time to review what you have done, read related material, or help your team where appropriate.',
        ar: 'أخبر مشرفك واطلب المهمة التالية. استثمر الوقت في مراجعة ما أنجزته أو الاطلاع على مواد ذات صلة أو مساعدة فريقك عند الحاجة.',
      },
    },
    {
      id: 'faq-signature',
      question: { en: 'I need my supervisor’s signature.', ar: 'أحتاج توقيع المشرف.' },
      answer: {
        en: 'Prepare the document fully, highlight where the signature is required, and give your supervisor enough lead time. Follow up politely rather than resending the document.',
        ar: 'جهّز المستند بالكامل، وحدّد موضع التوقيع، وامنح مشرفك وقتًا كافيًا. تابع بأدب بدلًا من إعادة إرسال المستند.',
      },
    },
    {
      id: 'faq-university',
      question: {
        en: 'I need to submit a university report.',
        ar: 'أحتاج تسليم تقرير جامعي.',
      },
      answer: {
        en: 'Share the report template and deadline with your supervisor. Confirm with them what information from SAAK can appear in the report before you include it.',
        ar: 'شارك مشرفك نموذج التقرير وموعد التسليم، واستوضح منه ما يمكن إدراجه من معلومات ساك قبل كتابته.',
      },
    },
    {
      id: 'faq-publish',
      question: {
        en: 'I want to publish my training experience on LinkedIn.',
        ar: 'أريد نشر تجربتي التدريبية على لينكد إن.',
      },
      answer: {
        en: 'Any post that mentions SAAK, its projects, clients or systems needs prior approval. Share your draft with your supervisor and wait for sign-off before publishing.',
        ar: 'أي منشور يذكر ساك أو مشاريعها أو عملاءها أو أنظمتها يحتاج موافقة مسبقة. شارك مسودتك مع مشرفك وانتظر الموافقة قبل النشر.',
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
    {
      id: 'faq-support',
      question: {
        en: 'I need help with my training experience.',
        ar: 'أحتاج دعمًا بخصوص تجربتي التدريبية.',
      },
      answer: {
        en: 'Reach out to your training coordinator — their contact details are in the final chapter. They are here to help, not to judge.',
        ar: 'تواصل مع منسق التدريب — بياناته في الفصل الأخير. وجوده لمساندتك، لا لتقييمك.',
      },
    },
  ];

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-ground"
    >
      {/* HERO */}
      <div className="relative flex min-h-[100svh] w-full items-center overflow-hidden">
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute top-[14vh] select-none font-sans font-semibold leading-none text-navy-900/6',
            isRTL ? 'left-[6vw]' : 'right-[6vw]',
          )}
          style={{ fontSize: 'min(40vw, 500px)', letterSpacing: '-0.05em' }}
        >
          {chapter.index}
        </span>

        <div className="shell relative z-10 grid flex-1 items-center gap-12 pt-[calc(var(--nav-height)+16px)] pb-[80px] lg:grid-cols-12">
          <div className={cn('order-1 lg:col-span-6', isRTL ? 'lg:order-2' : 'lg:order-1')}>
            <HeroSlot model="models/laptop.glb" label="Training laptop" tone="ivory" heightClass="h-[62vh]" />
          </div>

          <div className={cn('order-2 lg:col-span-6', isRTL ? 'lg:order-1' : 'lg:order-2')}>
            <p className="inline-flex items-center gap-3 text-label uppercase text-navy-900/55">
              <span>{t(REDESIGN_UI.productName)}</span>
              <span aria-hidden="true">/</span>
              <span className="text-green">{t({ en: 'Chapter Five', ar: 'الفصل الخامس' })}</span>
            </p>

            <h2 id={`${chapter.id}-title`} className="mt-5 text-display text-navy-900">
              {t({ en: 'Practical guide.', ar: 'الدليل العملي.' })}
            </h2>

            <p className="mt-6 max-w-reading text-lead text-navy-900/70">
              {t({
                en: 'The day-to-day handbook: a checklist for every phase of your training, and plain answers to the questions trainees actually ask.',
                ar: 'المرجع اليومي: قوائم تحقق لكل مرحلة من تدريبك، وإجابات واضحة على الأسئلة التي يسألها المتدربون فعلًا.',
              })}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`#${chapter.id}-checklists`}
                className="rounded-pill bg-green px-6 py-3 text-small font-semibold text-ground transition-transform hover:-translate-y-0.5"
              >
                {t({ en: 'Open checklists', ar: 'افتح قوائم التحقق' })}
              </a>
              <a
                href={`#${chapter.id}-faq`}
                className="rounded-pill border border-navy-900/20 px-6 py-3 text-small font-semibold text-navy-900 transition-colors hover:border-green hover:text-green"
              >
                {t({ en: 'What should I do if…', ar: 'ماذا أفعل إذا…' })}
              </a>
            </div>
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

      {/* FAQ — What should I do if */}
      <div id={`${chapter.id}-faq`} className="bg-ground pb-28 pt-20">
        <div className="shell">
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
    <li className="overflow-hidden rounded-md border border-navy-900/10 bg-ground">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start transition-colors hover:bg-ground-200/60"
      >
        <span className="text-h3 text-navy-900">{t(item.question)}</span>
        <span className="shrink-0 text-green" aria-hidden="true">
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
