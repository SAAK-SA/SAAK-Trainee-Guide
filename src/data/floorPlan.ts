/**
 * Floor-plan legend — the trainee's view of the SAAK facility.
 *
 * The background is the approved, colour-coded architectural drawing
 * (public/images/floor-plan-colored.webp). This legend maps each colour
 * on that drawing to the facility it marks, in SAAK's bilingual copy.
 * Colours and room positions come straight from the drawing, so the map
 * and the key always agree.
 */
import type { Localized } from '@/i18n/types';

export interface LegendItem {
  id: string;
  /** Swatch colour sampled from the coloured drawing. */
  color: string;
  label: Localized;
  rooms: Localized;
}

export const FLOOR_PLAN_IMAGE = 'images/floor-plan-colored.webp';

/** Native drawing size, used as the SVG/image aspect reference. */
export const IMG_W = 2000;
export const IMG_H = 1414;

export interface Hotspot {
  id: string;
  /** Rect in the drawing's native coordinate space (2000×1414). */
  rect: { x: number; y: number; w: number; h: number };
  label: Localized;
  body: Localized;
  /** Legend key this room belongs to (drives the accent colour). */
  legend: string;
}

/** Accent colour per legend key, for hover/selected outline. */
export const LEGEND_ACCENT: Record<string, string> = {
  offices: '#05875D',
  restrooms: '#193D70',
  kitchen: '#05875D',
  reception: '#0E7C83',
  shared: '#B4486B',
};

/** Clickable rooms, calibrated to the coloured drawing. */
export const HOTSPOTS: Hotspot[] = [
  {
    id: 'ladies-office',
    rect: { x: 180, y: 60, w: 265, h: 285 },
    label: { en: "Ladies' Offices", ar: 'مكاتب السيدات' },
    body: { en: 'Dedicated office area for the women on the team.', ar: 'منطقة مكاتب مخصّصة للسيدات في الفريق.' },
    legend: 'offices',
  },
  {
    id: 'offices',
    rect: { x: 450, y: 420, w: 390, h: 490 },
    label: { en: 'Offices', ar: 'المكاتب' },
    body: { en: 'The open-plan offices — where most of the team, and trainees, work day to day.', ar: 'المكاتب المفتوحة — حيث يعمل معظم الفريق والمتدربون بشكل يومي.' },
    legend: 'offices',
  },
  {
    id: 'ladies-toilet',
    rect: { x: 535, y: 60, w: 165, h: 285 },
    label: { en: "Ladies' Restroom", ar: 'دورة مياه السيدات' },
    body: { en: 'Restroom facilities for women.', ar: 'دورات مياه مخصّصة للسيدات.' },
    legend: 'restrooms',
  },
  {
    id: 'men-toilet',
    rect: { x: 945, y: 150, w: 190, h: 195 },
    label: { en: "Men's Restroom", ar: 'دورة مياه الرجال' },
    body: { en: 'Restroom facilities for men.', ar: 'دورات مياه مخصّصة للرجال.' },
    legend: 'restrooms',
  },
  {
    id: 'kitchen',
    rect: { x: 710, y: 60, w: 150, h: 285 },
    label: { en: 'Kitchen', ar: 'المطبخ' },
    body: { en: 'Shared kitchen — coffee, water and space to prepare food.', ar: 'مطبخ مشترك — قهوة ومياه ومساحة لتحضير الطعام.' },
    legend: 'kitchen',
  },
  {
    id: 'reception',
    rect: { x: 610, y: 1120, w: 760, h: 285 },
    label: { en: 'Reception', ar: 'الاستقبال' },
    body: { en: 'Where every visitor and trainee signs in. Your badge is issued here on day one.', ar: 'نقطة تسجيل كل زائر ومتدرب. تُستلم بطاقتك هنا في اليوم الأول.' },
    legend: 'reception',
  },
  {
    id: 'meeting-room',
    rect: { x: 1560, y: 60, w: 340, h: 285 },
    label: { en: 'Meeting Room', ar: 'قاعة الاجتماعات' },
    body: { en: 'Room for team sessions, trainee briefings and visitor presentations.', ar: 'قاعة لجلسات الفرق وإحاطة المتدربين وعروض الزوار.' },
    legend: 'shared',
  },
  {
    id: 'stairs',
    rect: { x: 180, y: 1120, w: 360, h: 285 },
    label: { en: 'Stairs', ar: 'السلالم' },
    body: { en: 'Staircase. Use the stairs in any emergency — never the lift.', ar: 'السلالم. استخدمها في أي حالة طوارئ، ولا تستخدم المصعد.' },
    legend: 'shared',
  },
  {
    id: 'lift',
    rect: { x: 1858, y: 1140, w: 122, h: 175 },
    label: { en: 'Lift', ar: 'المصعد' },
    body: { en: 'Elevator serving all floors. Use the stairs during an emergency.', ar: 'المصعد يخدم جميع الطوابق. استخدم السلالم في حالات الطوارئ.' },
    legend: 'shared',
  },
];

export const LEGEND: LegendItem[] = [
  {
    id: 'offices',
    color: '#CFE8DF',
    label: { en: 'Offices', ar: 'المكاتب' },
    rooms: { en: 'Offices & ladies’ offices', ar: 'المكاتب ومكاتب السيدات' },
  },
  {
    id: 'restrooms',
    color: '#D6DDE6',
    label: { en: 'Restrooms', ar: 'دورات المياه' },
    rooms: { en: 'Ladies’ & men’s restrooms', ar: 'دورات مياه السيدات والرجال' },
  },
  {
    id: 'kitchen',
    color: '#F3F1CC',
    label: { en: 'Kitchen', ar: 'المطبخ' },
    rooms: { en: 'Shared kitchens', ar: 'المطابخ المشتركة' },
  },
  {
    id: 'reception',
    color: '#C7E8EA',
    label: { en: 'Reception', ar: 'الاستقبال' },
    rooms: { en: 'Main & secondary reception', ar: 'الاستقبال الرئيسي والفرعي' },
  },
  {
    id: 'shared',
    color: '#F3D7D9',
    label: { en: 'Shared facilities', ar: 'مرافق مشتركة' },
    rooms: { en: 'Meeting room, stairs, lift', ar: 'قاعة الاجتماعات، السلالم، المصعد' },
  },
];
