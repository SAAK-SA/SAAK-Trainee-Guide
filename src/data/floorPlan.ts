/**
 * Floor-plan data — the trainee's view of the SAAK facility.
 *
 * Positions follow the approved architectural drawing (kept as a
 * background image). Only the facilities a trainee actually needs to
 * know are listed here: essential offices, reception, restrooms,
 * kitchen and the emergency stair / lift. Private offices, stores,
 * CEO/EVP offices and generic "Office" rooms do NOT appear as hotspots
 * — they remain visible on the drawing but are not interactive.
 */
import type { Localized } from '@/i18n/types';

export type Point = readonly [number, number];

export type FacilityKind =
  | 'office'     // essential office (HR, Quality, Lab, Meeting)
  | 'reception'  // entry / sign-in
  | 'restroom'   // toilets
  | 'kitchen'    // kitchen
  | 'exit'       // emergency stairs
  | 'lift';      // elevator

export interface Hotspot {
  id: string;
  /** Rect in the background image's native coordinate space (2000×1414). */
  rect: { x: number; y: number; w: number; h: number };
  label: Localized;
  body: Localized;
  kind: FacilityKind;
}

/** Colour per facility kind — SAAK brand palette only (navy + green). */
export const KIND_COLORS: Record<FacilityKind, { fill: string; stroke: string; active: string; label: Localized }> = {
  office: {
    fill: 'rgba(25, 61, 112, 0.20)',    // navy soft
    stroke: 'rgba(25, 61, 112, 0.65)',
    active: '#193D70',
    label: { en: 'Key offices', ar: 'المكاتب الأساسية' },
  },
  reception: {
    fill: 'rgba(5, 135, 93, 0.22)',     // green soft (public / welcome)
    stroke: 'rgba(5, 135, 93, 0.65)',
    active: '#05875D',
    label: { en: 'Reception', ar: 'الاستقبال' },
  },
  restroom: {
    fill: 'rgba(25, 61, 112, 0.10)',    // navy lighter
    stroke: 'rgba(25, 61, 112, 0.45)',
    active: '#193D70',
    label: { en: 'Restrooms', ar: 'دورات المياه' },
  },
  kitchen: {
    fill: 'rgba(5, 135, 93, 0.10)',     // green lighter
    stroke: 'rgba(5, 135, 93, 0.45)',
    active: '#05875D',
    label: { en: 'Kitchen', ar: 'المطبخ' },
  },
  exit: {
    fill: 'rgba(5, 135, 93, 0.28)',     // brand green — safety / "go safe"
    stroke: '#05875D',
    active: '#05875D',
    label: { en: 'Emergency exit', ar: 'مخرج الطوارئ' },
  },
  lift: {
    fill: 'rgba(25, 61, 112, 0.07)',    // navy very light
    stroke: 'rgba(25, 61, 112, 0.35)',
    active: '#193D70',
    label: { en: 'Lift', ar: 'المصعد' },
  },
};

/** Reception starting point (bottom-centre of the plan). */
export const RECEPTION_START: Point = [1040, 1130];

export const HOTSPOTS: Hotspot[] = [
  // ── Key offices ────────────────────────────────────────────────────
  {
    id: 'hr-office',
    rect: { x: 180, y: 370, w: 282, h: 260 },
    label: { en: 'HR Office', ar: 'مكتب الموارد البشرية' },
    body: {
      en: 'Human Resources — raise any attendance, leave, documentation or trainee-coordination question here.',
      ar: 'الموارد البشرية — لأي استفسار يخص الحضور أو الإجازة أو المستندات أو تنسيق التدريب.',
    },
    kind: 'office',
  },
  {
    id: 'quality-manager',
    rect: { x: 180, y: 640, w: 282, h: 180 },
    label: { en: 'Quality Manager', ar: 'مدير الجودة' },
    body: {
      en: "Quality Manager's office — oversees standards, inspection and process reviews.",
      ar: 'مكتب مدير الجودة — يشرف على المعايير والفحص ومراجعة الإجراءات.',
    },
    kind: 'office',
  },
  {
    id: 'lab',
    rect: { x: 870, y: 380, w: 530, h: 580 },
    label: { en: 'Lab', ar: 'المعمل' },
    body: {
      en: 'The lab — where hands-on testing, prototyping and most trainee technical work happens.',
      ar: 'المعمل — مكان الفحص العملي وبناء النماذج ومعظم العمل الفني للمتدربين.',
    },
    kind: 'office',
  },
  {
    id: 'meeting-room',
    rect: { x: 1570, y: 60, w: 320, h: 260 },
    label: { en: 'Meeting Room', ar: 'قاعة الاجتماعات' },
    body: {
      en: 'Formal meeting room for team sessions, trainee briefings and visitor presentations.',
      ar: 'قاعة اجتماعات رسمية لجلسات الفرق وإحاطة المتدربين وعروض الزوار.',
    },
    kind: 'office',
  },

  // ── Reception ──────────────────────────────────────────────────────
  {
    id: 'reception-1',
    rect: { x: 870, y: 1120, w: 350, h: 275 },
    label: { en: 'Main Reception', ar: 'الاستقبال الرئيسي' },
    body: {
      en: 'Where every visitor and trainee signs in. Your badge is issued here on day one.',
      ar: 'نقطة تسجيل كل زائر ومتدرب. تُستلم بطاقتك هنا في اليوم الأول.',
    },
    kind: 'reception',
  },
  {
    id: 'reception-2',
    rect: { x: 1240, y: 1120, w: 310, h: 275 },
    label: { en: 'Reception', ar: 'الاستقبال' },
    body: {
      en: 'Secondary reception area adjacent to the right-wing entrance.',
      ar: 'منطقة استقبال ثانوية بجوار المدخل الأيمن.',
    },
    kind: 'reception',
  },

  // ── Kitchen ────────────────────────────────────────────────────────
  {
    id: 'kitchen-1',
    rect: { x: 710, y: 60, w: 185, h: 260 },
    label: { en: 'Kitchen', ar: 'المطبخ' },
    body: {
      en: 'Shared kitchen — coffee, water and space to prepare food.',
      ar: 'مطبخ مشترك — قهوة ومياه ومساحة لتحضير الطعام.',
    },
    kind: 'kitchen',
  },
  {
    id: 'kitchen-2',
    rect: { x: 900, y: 60, w: 200, h: 260 },
    label: { en: 'Kitchen', ar: 'المطبخ' },
    body: {
      en: 'Second kitchen adjacent to the first.',
      ar: 'مطبخ ثانٍ ملاصق للأول.',
    },
    kind: 'kitchen',
  },

  // ── Restrooms ──────────────────────────────────────────────────────
  {
    id: 'ladies-toilet',
    rect: { x: 540, y: 60, w: 165, h: 260 },
    label: { en: "Ladies Restroom", ar: 'دورة مياه السيدات' },
    body: { en: 'Restroom facilities for women.', ar: 'دورات مياه مخصصة للسيدات.' },
    kind: 'restroom',
  },
  {
    id: 'men-toilet',
    rect: { x: 1105, y: 60, w: 155, h: 260 },
    label: { en: "Men's Restroom", ar: 'دورة مياه الرجال' },
    body: { en: 'Restroom facilities for men.', ar: 'دورات مياه مخصصة للرجال.' },
    kind: 'restroom',
  },
  {
    id: 'toilet',
    rect: { x: 1265, y: 60, w: 115, h: 260 },
    label: { en: 'Restroom', ar: 'دورة مياه' },
    body: {
      en: 'Additional restroom on the right side of the floor.',
      ar: 'دورة مياه إضافية في الجهة اليمنى من الطابق.',
    },
    kind: 'restroom',
  },

  // ── Emergency exit ─────────────────────────────────────────────────
  {
    id: 'stairs',
    rect: { x: 180, y: 1120, w: 320, h: 280 },
    label: { en: 'Stairs — emergency exit', ar: 'السلالم — مخرج الطوارئ' },
    body: {
      en: 'Staircase. Use this in any emergency; do not use the lift.',
      ar: 'السلالم. استخدمها في أي حالة طوارئ، ولا تستخدم المصعد.',
    },
    kind: 'exit',
  },

  // ── Lift ───────────────────────────────────────────────────────────
  {
    id: 'lift',
    rect: { x: 1880, y: 1130, w: 95, h: 150 },
    label: { en: 'Lift', ar: 'المصعد' },
    body: {
      en: 'Elevator serving all floors. Use the stairs in an emergency.',
      ar: 'المصعد يخدم جميع الطوابق. استخدم السلالم في حالات الطوارئ.',
    },
    kind: 'lift',
  },
];
