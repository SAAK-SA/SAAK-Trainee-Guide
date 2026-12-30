import type { Localized } from '@/i18n/types';

/**
 * CHAPTERS — six editorial chapters that drive the interactive redesign.
 *
 * Each chapter has a 3D hero intro and a readable content body. The order
 * here drives the scroll sequence, the progress bar, and the persistent
 * chapter navigator.
 *
 * Copy here is the summary shown on the chapter title plate. The deep
 * body copy stays in content.ts so the production site and this redesign
 * can share the same source of truth and the same approved wording.
 */

export interface ChapterMeta {
  id: string;
  index: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  /** Dominant surface tone of the chapter — drives background rhythm. */
  tone: 'ivory' | 'ice' | 'navy';
  /** Procedural 3D hero this chapter uses (names resolved in r3f/). */
  hero:
    | 'badge'
    | 'notebook'
    | 'workshop'
    | 'safety'
    | 'laptop'
    | 'certificate';
}

export const CHAPTERS: readonly ChapterMeta[] = [
  {
    id: 'welcome',
    index: '01',
    titleAr: 'مرحبًا بك في ساك',
    titleEn: 'Welcome to SAAK',
    descAr:
      'بطاقتك، مشرفك، أول يوم. تعرّف على الشركة التي تنضمّ إليها قبل أن تطأ قدمك المدخل.',
    descEn:
      'Your badge, your supervisor, your first day. Learn the company you’re joining before you walk through the door.',
    tone: 'ivory',
    hero: 'badge',
  },
  {
    id: 'journey',
    index: '02',
    titleAr: 'رحلتك التدريبية',
    titleEn: 'Your Training Journey',
    descAr:
      'من التهيئة إلى الإتمام — مراحل تدريبك وما يُنتظر منك في كل مرحلة.',
    descEn:
      'From orientation to completion — every stage of your training and what’s expected of you.',
    tone: 'ice',
    hero: 'notebook',
  },
  {
    id: 'environment',
    index: '03',
    titleAr: 'بيئة العمل',
    titleEn: 'The Work Environment',
    descAr:
      'سلوكنا اليومي، والحفاظ على ممتلكات الشركة، والسياسات التي تنظّم العمل.',
    descEn:
      'How we conduct ourselves, how we care for company property, and the policies that keep us aligned.',
    tone: 'ivory',
    hero: 'workshop',
  },
  {
    id: 'safety',
    index: '04',
    titleAr: 'الأمن والسلامة',
    titleEn: 'Security & Safety',
    descAr:
      'معدات الوقاية، إجراءات الطوارئ، والمناطق التي تحتاج تصريحًا للدخول.',
    descEn:
      'Protective equipment, emergency procedures, and areas that require clearance.',
    tone: 'ivory',
    hero: 'safety',
  },
  {
    id: 'management',
    index: '05',
    titleAr: 'إدارة التدريب',
    titleEn: 'Training Management',
    descAr:
      'منصّة المتدرب — خطّتك، مهامك، تقاريرك، وتقييماتك. والسرية التي تحكمها.',
    descEn:
      'The trainee portal — your plan, tasks, reports, evaluations, and the confidentiality that governs them.',
    tone: 'ice',
    hero: 'laptop',
  },
  {
    id: 'completion',
    index: '06',
    titleAr: 'إتمام التدريب والموارد',
    titleEn: 'Completion & Resources',
    descAr:
      'شهادتك، لائحة العمل، الإقرار. كل ما تحتاجه لإغلاق فترة التدريب.',
    descEn:
      'Your certificate, the work regulations, the acknowledgement. Everything you need to close out your training.',
    tone: 'ivory',
    hero: 'certificate',
  },
] as const;

export const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ── UI chrome strings specific to the redesign ─────────────────────────── */

export const REDESIGN_UI = {
  brandName:   { en: 'SAAK International',          ar: 'ساك الدولية' } satisfies Localized,
  productName: { en: 'Trainee Handbook',            ar: 'دليل المتدرب' } satisfies Localized,
  subtitle:    {
    en: 'From your first day to training completion.',
    ar: 'من يومك الأول حتى إتمام التدريب.',
  } satisfies Localized,
  startJourney: { en: 'Start Your Journey',         ar: 'ابدأ رحلتك' } satisfies Localized,
  exploreContents: { en: 'Explore Contents',        ar: 'استعرض الفهرس' } satisfies Localized,
  exploreChapter:  { en: 'Explore Chapter',         ar: 'ابدأ القراءة' } satisfies Localized,
  resume:       { en: 'Resume reading',             ar: 'استكمل القراءة' } satisfies Localized,
  readingProgress: { en: 'Reading progress',        ar: 'تقدّم القراءة' } satisfies Localized,
  next:         { en: 'Next chapter',               ar: 'الفصل التالي' } satisfies Localized,
  prev:         { en: 'Previous chapter',           ar: 'الفصل السابق' } satisfies Localized,
  openIndex:    { en: 'Open table of contents',     ar: 'فتح الفهرس' } satisfies Localized,
  closeIndex:   { en: 'Close table of contents',    ar: 'إغلاق الفهرس' } satisfies Localized,
  search:       { en: 'Search the handbook',        ar: 'ابحث في الدليل' } satisfies Localized,
  languageSwitch: { en: 'Switch language',          ar: 'تغيير اللغة' } satisfies Localized,
  placeholderNote: {
    en: 'PROCEDURAL 3D — awaiting Blender export',
    ar: 'نموذج ثلاثي الأبعاد مؤقّت — بانتظار ملفات Blender',
  } satisfies Localized,
} as const;
