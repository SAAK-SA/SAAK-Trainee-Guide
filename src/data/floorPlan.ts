/**
 * Floor-plan data — the trainee's view of the SAAK facility.
 *
 * Only the facilities a trainee needs to locate are marked, per the
 * approved scope: the offices, the ladies' offices, the men's and
 * ladies' restrooms, and the kitchen. Everything else on the drawing
 * (HR, Lab, Meeting Room, CEO/EVP offices, store, reception, lift,
 * stairs) stays visible on the plan but is not an interactive hotspot.
 *
 * Rects are in the background image's native coordinate space
 * (2000 × 1414) and were calibrated against the drawing.
 */
import type { Localized } from '@/i18n/types';

export type Point = readonly [number, number];

export type FacilityKind =
  | 'office'        // general offices (open-plan work area)
  | 'ladies-office' // ladies' offices
  | 'restroom'      // restrooms (men / ladies)
  | 'kitchen';      // kitchen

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
    fill: 'rgba(25, 61, 112, 0.20)',
    stroke: 'rgba(25, 61, 112, 0.70)',
    active: '#193D70',
    label: { en: 'Offices', ar: 'المكاتب' },
  },
  'ladies-office': {
    fill: 'rgba(5, 135, 93, 0.22)',
    stroke: 'rgba(5, 135, 93, 0.70)',
    active: '#05875D',
    label: { en: "Ladies' offices", ar: 'مكاتب السيدات' },
  },
  restroom: {
    fill: 'rgba(25, 61, 112, 0.12)',
    stroke: 'rgba(25, 61, 112, 0.50)',
    active: '#193D70',
    label: { en: 'Restrooms', ar: 'دورات المياه' },
  },
  kitchen: {
    fill: 'rgba(5, 135, 93, 0.12)',
    stroke: 'rgba(5, 135, 93, 0.50)',
    active: '#05875D',
    label: { en: 'Kitchen', ar: 'المطبخ' },
  },
};

export const HOTSPOTS: Hotspot[] = [
  // ── Ladies' offices (top-left room with workstations) ───────────────
  {
    id: 'ladies-office',
    rect: { x: 180, y: 60, w: 265, h: 285 },
    label: { en: "Ladies' Offices", ar: 'مكاتب السيدات' },
    body: {
      en: 'Dedicated office area for the women on the team.',
      ar: 'منطقة مكاتب مخصّصة للسيدات في الفريق.',
    },
    kind: 'ladies-office',
  },

  // ── Offices (central open-plan work area) ────────────────────────────
  {
    id: 'offices',
    rect: { x: 450, y: 420, w: 390, h: 490 },
    label: { en: 'Offices', ar: 'المكاتب' },
    body: {
      en: 'The open-plan offices — where most of the team, and trainees, work day to day.',
      ar: 'المكاتب المفتوحة — حيث يعمل معظم الفريق والمتدربون بشكل يومي.',
    },
    kind: 'office',
  },

  // ── Ladies' restroom ────────────────────────────────────────────────
  {
    id: 'ladies-toilet',
    rect: { x: 535, y: 60, w: 165, h: 285 },
    label: { en: "Ladies' Restroom", ar: 'دورة مياه السيدات' },
    body: { en: 'Restroom facilities for women.', ar: 'دورات مياه مخصّصة للسيدات.' },
    kind: 'restroom',
  },

  // ── Men's restroom ──────────────────────────────────────────────────
  {
    id: 'men-toilet',
    rect: { x: 945, y: 150, w: 190, h: 195 },
    label: { en: "Men's Restroom", ar: 'دورة مياه الرجال' },
    body: { en: 'Restroom facilities for men.', ar: 'دورات مياه مخصّصة للرجال.' },
    kind: 'restroom',
  },

  // ── Kitchen (one) ───────────────────────────────────────────────────
  {
    id: 'kitchen',
    rect: { x: 710, y: 60, w: 150, h: 285 },
    label: { en: 'Kitchen', ar: 'المطبخ' },
    body: {
      en: 'Shared kitchen — coffee, water and space to prepare food.',
      ar: 'مطبخ مشترك — قهوة ومياه ومساحة لتحضير الطعام.',
    },
    kind: 'kitchen',
  },
];
