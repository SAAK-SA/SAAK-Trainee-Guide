/**
 * Site map data — editable source for rooms, corridors and routes.
 *
 * Positions match the supplied architectural plan. There is no open
 * work area; each small cell in the centre is a separate private
 * office. The large central room is the "Electronics Lab" (معمل
 * الكترونيات), not a lab in the generic sense.
 *
 * Interactive rooms (public / trainee-facing) have `interactive: true`;
 * private offices render as non-interactive. Routes are hand-defined
 * corridor paths from the main reception.
 */
import type { Localized } from '@/i18n/types';

export type Point = readonly [number, number];

export type FacilityIcon =
  | 'reception'
  | 'restroom'
  | 'elevator'
  | 'stairs'
  | 'kitchen'
  | 'meeting';

/** Furniture style rendered inside a room. */
export type Furniture =
  | 'desk'           // single desk + chair, centred
  | 'desk-pair'      // 2 desks back-to-back
  | 'desk-cluster-6' // 6 desks in 2 rows of 3 (Ladies Office)
  | 'meeting-table'  // oval table + chairs around
  | 'lab-benches'    // 4 long workbenches with stools
  | 'kitchen'        // kitchen counter + optional sink
  | 'kitchen-sink'   // kitchen counter WITH sink
  | 'toilet-2'       // 2 toilet fixtures + divider
  | 'toilet-1'       // single toilet fixture
  | 'reception-desk' // long reception counter
  | 'shelves'        // horizontal shelf pattern (stores)
  | 'stairs'         // stair tread pattern + arrow
  | 'lift-cabin'     // elevator cabin with diagonal lines
  | 'exec-desk';     // larger desk for EVP office

export interface Room {
  id: string;
  rect: { x: number; y: number; w: number; h: number };
  label: Localized;
  body?: Localized;
  tone: 'public' | 'service' | 'production' | 'admin' | 'passive';
  facility?: FacilityIcon;
  furniture?: Furniture;
  interactive: boolean;
  /** Door location on the corridor side of the room. */
  doorPoint: Point;
  /** Waypoint sequence from the main reception to the door. */
  route?: Point[];
}

/* Corridor polygons — white "floor" shapes between rooms. */
export const CORRIDORS: { points: Point[] }[] = [
  // Top horizontal corridor (serves top row + the vertical corridors)
  { points: [[170, 160], [825, 160], [825, 175], [170, 175]] },
  // Left vertical spine (serves HR, Quality Manager, left office)
  { points: [[170, 160], [185, 160], [185, 510], [170, 510]] },
  // Central vertical corridor (between individual offices and Electronics Lab)
  { points: [[390, 175], [405, 175], [405, 510], [390, 510]] },
  // Right vertical corridor (between Lab and CEO Secretary / right office)
  { points: [[655, 175], [670, 175], [670, 510], [655, 510]] },
  // Far-right vertical corridor
  { points: [[810, 175], [825, 175], [825, 510], [810, 510]] },
  // Bottom horizontal corridor (reception / stairs / lift access)
  { points: [[20, 510], [995, 510], [995, 525], [20, 525]] },
];

/** Reception entry door — the start of every route. */
export const RECEPTION_START: Point = [445, 517];

const R = (x: number, y: number): Point => [x, y];

export const ROOMS: Room[] = [
  // ── TOP ROW ────────────────────────────────────────────────────────
  {
    id: 'ladies-office',
    rect: { x: 30, y: 30, w: 240, h: 125 },
    label: { en: 'Ladies Office', ar: 'مكتب السيدات' },
    body: {
      en: 'Workspace reserved for female staff and trainees.',
      ar: 'مساحة عمل مخصصة للموظفات والمتدربات.',
    },
    tone: 'admin',
    furniture: 'desk-cluster-6',
    interactive: true,
    doorPoint: R(150, 160),
    route: [R(445, 517), R(177, 517), R(177, 167), R(150, 167), R(150, 160)],
  },
  {
    id: 'ladies-toilet',
    rect: { x: 278, y: 30, w: 65, h: 125 },
    label: { en: "Ladies Restroom", ar: 'دورة مياه السيدات' },
    body: { en: 'Restroom facilities for women.', ar: 'دورات مياه مخصصة للسيدات.' },
    tone: 'service',
    facility: 'restroom',
    furniture: 'toilet-2',
    interactive: true,
    doorPoint: R(310, 160),
    route: [R(445, 517), R(177, 517), R(177, 167), R(310, 167), R(310, 160)],
  },
  {
    id: 'kitchen-1',
    rect: { x: 350, y: 30, w: 100, h: 125 },
    label: { en: 'Kitchen', ar: 'مطبخ' },
    body: {
      en: 'Shared kitchen with coffee, water and space to prepare food.',
      ar: 'مطبخ مشترك فيه قهوة ومياه ومساحة لتحضير الطعام.',
    },
    tone: 'service',
    facility: 'kitchen',
    furniture: 'kitchen-sink',
    interactive: true,
    doorPoint: R(400, 160),
    route: [R(445, 517), R(397, 517), R(397, 167), R(400, 167), R(400, 160)],
  },
  {
    id: 'kitchen-2',
    rect: { x: 455, y: 30, w: 70, h: 125 },
    label: { en: 'Kitchen', ar: 'مطبخ' },
    body: {
      en: 'Second kitchen adjacent to the first.',
      ar: 'مطبخ ثانٍ ملاصق للأول.',
    },
    tone: 'service',
    facility: 'kitchen',
    furniture: 'kitchen',
    interactive: true,
    doorPoint: R(490, 160),
    route: [R(445, 517), R(397, 517), R(397, 167), R(490, 167), R(490, 160)],
  },
  {
    id: 'men-toilet',
    rect: { x: 533, y: 30, w: 75, h: 125 },
    label: { en: "Men's Restroom", ar: 'دورة مياه الرجال' },
    body: { en: 'Restroom facilities for men.', ar: 'دورات مياه مخصصة للرجال.' },
    tone: 'service',
    facility: 'restroom',
    furniture: 'toilet-2',
    interactive: true,
    doorPoint: R(570, 160),
    route: [R(445, 517), R(397, 517), R(397, 167), R(570, 167), R(570, 160)],
  },
  {
    id: 'toilet',
    rect: { x: 614, y: 30, w: 55, h: 125 },
    label: { en: 'Restroom', ar: 'دورة مياه' },
    body: { en: 'Additional restroom on the right side of the floor.', ar: 'دورة مياه إضافية في الجهة اليمنى من الطابق.' },
    tone: 'service',
    facility: 'restroom',
    furniture: 'toilet-1',
    interactive: true,
    doorPoint: R(640, 160),
    route: [R(445, 517), R(662, 517), R(662, 167), R(640, 167), R(640, 160)],
  },
  {
    id: 'top-office',
    rect: { x: 677, y: 30, w: 125, h: 125 },
    label: { en: 'Office', ar: 'مكتب' },
    tone: 'admin',
    furniture: 'desk',
    interactive: false,
    doorPoint: R(740, 160),
  },
  {
    id: 'meeting-room',
    rect: { x: 820, y: 30, w: 165, h: 125 },
    label: { en: 'Meeting Room', ar: 'قاعة الاجتماعات' },
    body: {
      en: 'Formal meeting room for team sessions, trainee briefings and visitor presentations.',
      ar: 'قاعة اجتماعات رسمية لجلسات الفرق وإحاطة المتدربين وعروض الزوار.',
    },
    tone: 'admin',
    facility: 'meeting',
    furniture: 'meeting-table',
    interactive: true,
    doorPoint: R(900, 160),
    route: [R(445, 517), R(818, 517), R(818, 167), R(900, 167), R(900, 160)],
  },

  // ── LEFT COLUMN ───────────────────────────────────────────────────
  {
    id: 'hr-office',
    rect: { x: 30, y: 180, w: 135, h: 105 },
    label: { en: 'HR Office', ar: 'مكتب الموارد البشرية' },
    body: {
      en: 'Human Resources — raise any attendance, leave, documentation or trainee-coordination question here.',
      ar: 'الموارد البشرية — لأي استفسار يخص الحضور أو الإجازة أو المستندات أو تنسيق التدريب.',
    },
    tone: 'admin',
    furniture: 'desk',
    interactive: true,
    doorPoint: R(170, 230),
    route: [R(445, 517), R(177, 517), R(177, 230), R(170, 230)],
  },
  {
    id: 'quality-manager',
    rect: { x: 30, y: 293, w: 135, h: 90 },
    label: { en: 'Quality Manager', ar: 'مدير الجودة' },
    body: {
      en: "Quality Manager's office — oversees standards, inspection, and process reviews.",
      ar: 'مكتب مدير الجودة — يشرف على المعايير والفحص ومراجعة الإجراءات.',
    },
    tone: 'production',
    furniture: 'desk',
    interactive: true,
    doorPoint: R(170, 335),
    route: [R(445, 517), R(177, 517), R(177, 335), R(170, 335)],
  },
  {
    id: 'left-office',
    rect: { x: 30, y: 391, w: 135, h: 105 },
    label: { en: 'Office', ar: 'مكتب' },
    tone: 'admin',
    furniture: 'desk',
    interactive: false,
    doorPoint: R(170, 440),
  },

  // ── CENTRE — individual offices (NOT an open area) ───────────────
  {
    id: 'office-1',
    rect: { x: 190, y: 180, w: 95, h: 105 },
    label: { en: 'Office', ar: 'مكتب' },
    tone: 'admin',
    furniture: 'desk',
    interactive: false,
    doorPoint: R(237, 285),
  },
  {
    id: 'office-2',
    rect: { x: 292, y: 180, w: 95, h: 105 },
    label: { en: 'Office', ar: 'مكتب' },
    tone: 'admin',
    furniture: 'desk',
    interactive: false,
    doorPoint: R(390, 230),
  },
  {
    id: 'office-3',
    rect: { x: 190, y: 293, w: 95, h: 100 },
    label: { en: 'Office', ar: 'مكتب' },
    tone: 'admin',
    furniture: 'desk',
    interactive: false,
    doorPoint: R(237, 285),
  },
  {
    id: 'office-4',
    rect: { x: 292, y: 293, w: 95, h: 100 },
    label: { en: 'Office', ar: 'مكتب' },
    tone: 'admin',
    furniture: 'desk',
    interactive: false,
    doorPoint: R(390, 345),
  },
  {
    id: 'office-5',
    rect: { x: 190, y: 401, w: 197, h: 95 },
    label: { en: 'Office', ar: 'مكتب' },
    tone: 'admin',
    furniture: 'desk-pair',
    interactive: false,
    doorPoint: R(388, 450),
  },

  // ── ELECTRONICS LAB (معمل الكترونيات) ─────────────────────────────
  {
    id: 'electronics-lab',
    rect: { x: 410, y: 180, w: 240, h: 316 },
    label: { en: 'Lab', ar: 'المعمل' },
    body: {
      en: 'The lab — where hands-on testing, prototyping and most trainee technical work happens.',
      ar: 'المعمل — مكان الفحص العملي وبناء النماذج ومعظم العمل الفني للمتدربين.',
    },
    tone: 'production',
    furniture: 'lab-benches',
    interactive: true,
    doorPoint: R(410, 335),
    route: [R(445, 517), R(397, 517), R(397, 335), R(410, 335)],
  },

  // ── RIGHT COLUMN ──────────────────────────────────────────────────
  {
    id: 'right-office',
    rect: { x: 675, y: 180, w: 130, h: 100 },
    label: { en: 'Office', ar: 'مكتب' },
    tone: 'admin',
    furniture: 'desk',
    interactive: false,
    doorPoint: R(670, 230),
  },
  {
    id: 'ceo-secretary',
    rect: { x: 675, y: 288, w: 130, h: 208 },
    label: { en: 'CEO Secretary', ar: 'سكرتير الرئيس التنفيذي' },
    body: {
      en: "CEO's secretary office — gateway to executive scheduling.",
      ar: 'مكتب سكرتير الرئيس التنفيذي — بوابة الجدولة التنفيذية.',
    },
    tone: 'admin',
    furniture: 'desk',
    interactive: true,
    doorPoint: R(670, 390),
    route: [R(445, 517), R(662, 517), R(662, 390), R(670, 390)],
  },
  {
    id: 'far-right-office',
    rect: { x: 830, y: 180, w: 155, h: 100 },
    label: { en: 'Office', ar: 'مكتب' },
    tone: 'admin',
    furniture: 'desk',
    interactive: false,
    doorPoint: R(825, 230),
  },
  {
    id: 'evp-office',
    rect: { x: 830, y: 288, w: 155, h: 208 },
    label: { en: 'EVP Office', ar: 'مكتب نائب الرئيس التنفيذي' },
    body: {
      en: 'Executive Vice President office. Schedule a visit through the CEO secretary.',
      ar: 'مكتب نائب الرئيس التنفيذي. تُحدَّد مواعيد الزيارة عبر سكرتير الرئيس التنفيذي.',
    },
    tone: 'admin',
    furniture: 'exec-desk',
    interactive: true,
    doorPoint: R(825, 390),
    route: [R(445, 517), R(818, 517), R(818, 390), R(825, 390)],
  },

  // ── BOTTOM ROW ────────────────────────────────────────────────────
  {
    id: 'store-left',
    rect: { x: 30, y: 528, w: 135, h: 55 },
    label: { en: 'Store', ar: 'مخزن' },
    tone: 'passive',
    furniture: 'shelves',
    interactive: false,
    doorPoint: R(100, 525),
  },
  {
    id: 'stairs',
    rect: { x: 185, y: 528, w: 130, h: 55 },
    label: { en: 'Stairs', ar: 'السلالم' },
    body: {
      en: 'Staircase — use this in any emergency; do not use the lift.',
      ar: 'السلالم — استخدمها في أي حالة طوارئ، ولا تستخدم المصعد.',
    },
    tone: 'service',
    facility: 'stairs',
    furniture: 'stairs',
    interactive: true,
    doorPoint: R(250, 525),
    route: [R(445, 517), R(250, 517), R(250, 525)],
  },
  {
    id: 'reception-1',
    rect: { x: 325, y: 528, w: 240, h: 55 },
    label: { en: 'Main Reception', ar: 'الاستقبال الرئيسي' },
    body: {
      en: 'Main reception — where every visitor and trainee signs in. Your badge is issued here on day one.',
      ar: 'الاستقبال الرئيسي — نقطة تسجيل كل زائر ومتدرب. تُستلم بطاقتك هنا في اليوم الأول.',
    },
    tone: 'public',
    facility: 'reception',
    furniture: 'reception-desk',
    interactive: true,
    doorPoint: RECEPTION_START,
    route: [RECEPTION_START],
  },
  {
    id: 'reception-2',
    rect: { x: 580, y: 528, w: 225, h: 55 },
    label: { en: 'Reception', ar: 'الاستقبال' },
    body: {
      en: 'Secondary reception area adjacent to the right-wing entrance.',
      ar: 'منطقة استقبال ثانوية بجوار المدخل الأيمن.',
    },
    tone: 'service',
    facility: 'reception',
    furniture: 'reception-desk',
    interactive: true,
    doorPoint: R(690, 525),
    route: [R(445, 517), R(690, 517), R(690, 525)],
  },
  {
    id: 'store-right',
    rect: { x: 820, y: 528, w: 105, h: 55 },
    label: { en: 'Store', ar: 'مخزن' },
    tone: 'passive',
    furniture: 'shelves',
    interactive: false,
    doorPoint: R(870, 525),
  },
  {
    id: 'lift',
    rect: { x: 935, y: 528, w: 50, h: 55 },
    label: { en: 'Lift', ar: 'المصعد' },
    body: {
      en: 'Elevator serving all floors. Use the stairs in an emergency.',
      ar: 'المصعد يخدم جميع الطوابق. استخدم السلالم في حالات الطوارئ.',
    },
    tone: 'service',
    facility: 'elevator',
    furniture: 'lift-cabin',
    interactive: true,
    doorPoint: R(960, 525),
    route: [R(445, 517), R(960, 517), R(960, 525)],
  },
];
