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
