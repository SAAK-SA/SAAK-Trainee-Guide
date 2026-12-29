import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import type { Localized } from '@/i18n/types';

interface Zone {
  id: string;
  /** SVG rectangle in a 1015×610 unit viewBox, matching the real layout. */
  rect: { x: number; y: number; w: number; h: number };
  label: Localized;
  body: Localized;
  tone: 'production' | 'admin' | 'service' | 'safety';
}

/**
 * Site map — ground-floor layout of the SAAK facility.
 *
 * The SVG mimics an architectural drawing: walls with real thickness
 * (rendered as a dark background with white room cut-outs on top), door
 * arcs at every room entry, and representative furniture inside each
 * room (desks + chairs, meeting tables, kitchen counters, restroom
 * fixtures, stairs, lift cabin, storage shelves). Positions follow the
 * approved architectural plan supplied by the author.
 *
 * Interaction: hover or click any room to focus it; the right-rail
 * detail panel updates with its description and the full zone list
 * stays keyboard-navigable.
 */
export function FloorPlan() {
  const { t, isRTL } = useLanguage();

  const zones: Zone[] = [
    // ── Top strip ───────────────────────────────────────────────────────
    { id: 'ladies-office',  rect: { x: 30, y: 30, w: 250, h: 130 }, tone: 'admin',      label: { en: 'Ladies Office',    ar: 'مكتب السيدات' },           body: { en: 'Private workspace for female staff and trainees, with dedicated desks and amenities.',                      ar: 'مساحة عمل مخصصة للموظفات والمتدربات، فيها مكاتب وتجهيزات خاصة.' } },
    { id: 'ladies-toilet',  rect: { x: 285, y: 30, w: 70, h: 130 },  tone: 'service',    label: { en: "Ladies Restroom",  ar: 'دورة مياه السيدات' },      body: { en: 'Restroom facilities for women.',                                                                             ar: 'دورات مياه مخصصة للسيدات.' } },
    { id: 'kitchen',        rect: { x: 360, y: 30, w: 175, h: 130 }, tone: 'service',    label: { en: 'Kitchens',          ar: 'المطبخ' },                  body: { en: 'Two adjacent kitchens with coffee, water and space to prepare food.',                                        ar: 'مطبخان متجاوران فيهما قهوة ومياه ومساحة لتحضير الطعام.' } },
    { id: 'men-toilet',     rect: { x: 540, y: 30, w: 80, h: 130 },  tone: 'service',    label: { en: "Men's Restroom",   ar: 'دورة مياه الرجال' },       body: { en: 'Restroom facilities for men.',                                                                               ar: 'دورات مياه مخصصة للرجال.' } },
    { id: 'toilet',         rect: { x: 625, y: 30, w: 55, h: 130 },  tone: 'service',    label: { en: 'Restroom',          ar: 'دورة مياه' },              body: { en: 'Additional restroom on the right side of the floor.',                                                        ar: 'دورة مياه إضافية في الجهة اليمنى من الطابق.' } },
    { id: 'top-office',     rect: { x: 685, y: 30, w: 125, h: 130 }, tone: 'admin',      label: { en: 'Office',            ar: 'مكتب' },                    body: { en: 'Private office for assigned staff.',                                                                         ar: 'مكتب خاص للموظف المعني.' } },
    { id: 'meeting-room',   rect: { x: 815, y: 30, w: 170, h: 130 }, tone: 'admin',      label: { en: 'Meeting Room',      ar: 'قاعة الاجتماعات' },        body: { en: 'Formal meeting room for team sessions, trainee briefings, and visitor presentations.',                        ar: 'قاعة اجتماعات رسمية لجلسات الفرق وإحاطة المتدربين وعروض الزوار.' } },

    // ── Left column ───────────────────────────────────────────────────
    { id: 'hr-office',      rect: { x: 30, y: 175, w: 140, h: 105 }, tone: 'admin',      label: { en: 'HR Office',         ar: 'مكتب الموارد البشرية' }, body: { en: 'Human Resources — raise any attendance, leave, documentation or trainee-coordination question here.',       ar: 'الموارد البشرية — لأي استفسار يخص الحضور أو الإجازة أو المستندات أو تنسيق التدريب.' } },
    { id: 'quality-manager',rect: { x: 30, y: 290, w: 140, h: 95 },  tone: 'production', label: { en: 'Quality Manager',   ar: 'مدير الجودة' },            body: { en: "Quality Manager's office — oversees standards, inspection, and process reviews.",                             ar: 'مكتب مدير الجودة — يشرف على المعايير والفحص ومراجعة الإجراءات.' } },
    { id: 'left-office',    rect: { x: 30, y: 395, w: 140, h: 105 }, tone: 'admin',      label: { en: 'Office',            ar: 'مكتب' },                    body: { en: 'Private office on the lower-left side of the floor.',                                                        ar: 'مكتب خاص في الجهة اليسرى السفلى من الطابق.' } },

    // ── Center: open workstations + lab ──────────────────────────────
    { id: 'open-office',    rect: { x: 180, y: 175, w: 210, h: 230 }, tone: 'admin',     label: { en: 'Open Work Area',    ar: 'مكاتب العمل المفتوحة' }, body: { en: 'Shared desks for engineering and admin staff. Trainees are usually assigned a desk here.',                     ar: 'مكاتب مشتركة لفريقي الهندسة والإدارة. يُخصَّص للمتدرب عادة مكتب هنا.' } },
    { id: 'center-office',  rect: { x: 180, y: 415, w: 210, h: 85 },  tone: 'admin',     label: { en: 'Office',            ar: 'مكتب' },                    body: { en: 'Private office at the base of the open work area.',                                                          ar: 'مكتب خاص في الجزء السفلي من منطقة العمل المفتوحة.' } },
    { id: 'lab',            rect: { x: 405, y: 175, w: 255, h: 325 }, tone: 'production', label: { en: 'Lab',               ar: 'المختبر' },                 body: { en: 'The central laboratory — where hands-on testing, prototyping and most trainee technical work happens.',       ar: 'المختبر المركزي — مكان الفحص العملي وبناء النماذج ومعظم العمل الفني للمتدربين.' } },

    // ── Right column ─────────────────────────────────────────────────
    { id: 'right-office',   rect: { x: 675, y: 175, w: 135, h: 100 }, tone: 'admin',     label: { en: 'Office',            ar: 'مكتب' },                    body: { en: 'Private office next to the lab.',                                                                           ar: 'مكتب خاص بجوار المختبر.' } },
    { id: 'ceo-secretary',  rect: { x: 675, y: 285, w: 135, h: 215 }, tone: 'admin',     label: { en: 'CEO Secretary',     ar: 'سكرتير الرئيس التنفيذي' },body: { en: "CEO's secretary office — gateway to executive scheduling.",                                                  ar: 'مكتب سكرتير الرئيس التنفيذي — بوابة الجدولة التنفيذية.' } },
    { id: 'far-right-office',rect: { x: 820, y: 175, w: 165, h: 100 }, tone: 'admin',    label: { en: 'Office',            ar: 'مكتب' },                    body: { en: 'Private office on the right wing.',                                                                          ar: 'مكتب خاص في الجناح الأيمن.' } },
    { id: 'evp-office',     rect: { x: 820, y: 285, w: 165, h: 215 }, tone: 'admin',     label: { en: 'EVP Office',        ar: 'مكتب نائب الرئيس التنفيذي' }, body: { en: 'Executive Vice President office. Schedule a visit through the CEO secretary.',                           ar: 'مكتب نائب الرئيس التنفيذي. تُحدَّد مواعيد الزيارة عبر سكرتير الرئيس التنفيذي.' } },

    // ── Bottom strip ────────────────────────────────────────────────
    { id: 'store-left',     rect: { x: 30, y: 515, w: 140, h: 65 },   tone: 'production', label: { en: 'Store',            ar: 'مخزن' },                    body: { en: 'Storage on the left side of the floor. Entry only with authorization.',                                       ar: 'مخزن في الجهة اليسرى من الطابق. الدخول بتصريح فقط.' } },
    { id: 'stairs',         rect: { x: 180, y: 515, w: 140, h: 65 },  tone: 'safety',    label: { en: 'Stairs',            ar: 'السلالم' },                 body: { en: 'Staircase — use this in any emergency; do not use the lift.',                                                ar: 'السلالم — استخدمها في أي حالة طوارئ، ولا تستخدم المصعد.' } },
    { id: 'reception-1',    rect: { x: 330, y: 515, w: 230, h: 65 },  tone: 'service',   label: { en: 'Reception',         ar: 'الاستقبال' },              body: { en: 'Main reception — where every visitor and trainee signs in. Your badge is issued here on day one.',           ar: 'الاستقبال الرئيسي — نقطة تسجيل كل زائر ومتدرب. تُستلم بطاقتك هنا في اليوم الأول.' } },
    { id: 'reception-2',    rect: { x: 570, y: 515, w: 240, h: 65 },  tone: 'service',   label: { en: 'Reception',         ar: 'الاستقبال' },              body: { en: 'Secondary reception area adjacent to the right-wing entrance.',                                              ar: 'منطقة استقبال ثانوية بجوار المدخل الأيمن.' } },
    { id: 'store-right',    rect: { x: 820, y: 515, w: 100, h: 65 },  tone: 'production', label: { en: 'Store',            ar: 'مخزن' },                    body: { en: 'Storage on the right side of the floor.',                                                                    ar: 'مخزن في الجهة اليمنى من الطابق.' } },
    { id: 'lift',           rect: { x: 925, y: 515, w: 60, h: 65 },   tone: 'safety',    label: { en: 'Lift',              ar: 'المصعد' },                  body: { en: 'Elevator serving all floors. Use the stairs in an emergency.',                                               ar: 'المصعد يخدم جميع الطوابق. استخدم السلالم في حالات الطوارئ.' } },
  ];

  const [activeId, setActiveId] = useState<string>('reception-1');
  const active = zones.find((z) => z.id === activeId) ?? zones[0];

  // Door positions per zone — small arc + opening gap at the room's entry.
  const doors: { zone: string; cx: number; cy: number; radius: number; sweep: number; from: number }[] = [
    { zone: 'ladies-office',   cx: 265, cy: 160, radius: 24, sweep: 1, from: 180 },
    { zone: 'ladies-toilet',   cx: 300, cy: 160, radius: 18, sweep: 1, from: 180 },
    { zone: 'kitchen',         cx: 395, cy: 160, radius: 20, sweep: 1, from: 180 },
    { zone: 'kitchen',         cx: 500, cy: 160, radius: 20, sweep: 1, from: 180 },
    { zone: 'men-toilet',      cx: 560, cy: 160, radius: 20, sweep: 1, from: 180 },
    { zone: 'toilet',          cx: 665, cy: 160, radius: 15, sweep: 1, from: 180 },
    { zone: 'top-office',      cx: 760, cy: 160, radius: 22, sweep: 1, from: 180 },
    { zone: 'meeting-room',    cx: 870, cy: 160, radius: 24, sweep: 1, from: 180 },

    { zone: 'hr-office',       cx: 170, cy: 230, radius: 20, sweep: 0, from: 0 },
    { zone: 'quality-manager', cx: 170, cy: 340, radius: 20, sweep: 0, from: 0 },
    { zone: 'left-office',     cx: 170, cy: 450, radius: 20, sweep: 0, from: 0 },

    { zone: 'open-office',     cx: 180, cy: 260, radius: 20, sweep: 1, from: 0 },
    { zone: 'center-office',   cx: 260, cy: 415, radius: 22, sweep: 1, from: 270 },
    { zone: 'lab',             cx: 405, cy: 240, radius: 22, sweep: 1, from: 0 },

    { zone: 'right-office',    cx: 675, cy: 240, radius: 20, sweep: 1, from: 0 },
    { zone: 'ceo-secretary',   cx: 675, cy: 330, radius: 20, sweep: 1, from: 0 },
    { zone: 'far-right-office',cx: 820, cy: 240, radius: 22, sweep: 1, from: 0 },
    { zone: 'evp-office',      cx: 820, cy: 350, radius: 24, sweep: 1, from: 0 },

    { zone: 'store-left',      cx: 170, cy: 555, radius: 18, sweep: 1, from: 0 },
    { zone: 'reception-1',     cx: 390, cy: 515, radius: 22, sweep: 1, from: 270 },
    { zone: 'reception-2',     cx: 710, cy: 515, radius: 22, sweep: 1, from: 270 },
    { zone: 'store-right',     cx: 820, cy: 555, radius: 18, sweep: 0, from: 0 },
  ];

  const toneBg = {
    production: { fill: '#F2F5F7', activeFill: '#DEE6ED' },
    admin:      { fill: '#F6F5EF', activeFill: '#EBE8DC' },
    service:    { fill: '#EDF3EE', activeFill: '#DAE7DD' },
    safety:     { fill: '#E5EFE8', activeFill: '#CCDFD1' },
  } as const;

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-12">
      {/* SVG floor plan */}
      <figure className="lg:col-span-8">
        <div className="relative overflow-hidden rounded-md border border-navy-900/15 bg-ground-200/50 p-4">
          <svg
            viewBox="0 0 1015 610"
            role="group"
            aria-label={t({ en: 'Site floor plan', ar: 'مخطط المكان' })}
            className="h-auto w-full"
          >
            <defs>
              <pattern id="shelves" width="18" height="6" patternUnits="userSpaceOnUse">
                <line x1="0" y1="3" x2="18" y2="3" stroke="#193D7044" strokeWidth="1" />
              </pattern>
              <pattern id="stairtreads" width="12" height="60" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="60" stroke="#193D70" strokeWidth="1.2" />
              </pattern>
            </defs>

            {/* 1. WALL MASS — dark fill that will show through between rooms */}
            <rect x="15" y="15" width="985" height="580" rx="4" fill="#07182F" />
            <rect x="21" y="21" width="973" height="568" rx="3" fill="#FFFFFF" />

            {/* 2. ROOM FILLS (each room floats on the wall mass with a small gap = wall thickness) */}
            {zones.map((zone) => {
              const isActive = zone.id === activeId;
              const tc = toneBg[zone.tone];
              return (
                <rect
                  key={`fill-${zone.id}`}
                  x={zone.rect.x}
                  y={zone.rect.y}
                  width={zone.rect.w}
                  height={zone.rect.h}
                  fill={isActive ? tc.activeFill : tc.fill}
                  stroke="#07182F"
                  strokeWidth="2"
                  rx="0"
                />
              );
            })}

            {/* 3. FURNITURE per zone */}
            {/* Ladies Office — two rows of 3 desks */}
            <DeskCluster x={55}  y={55}  rows={2} cols={3} w={60} h={40} />
            {/* Ladies Toilet — 2 fixtures */}
            <ToiletFixture x={295} y={50} />
            <ToiletFixture x={295} y={110} />
            {/* Kitchen — counter + sink + island */}
            <KitchenBlock x={370} y={45} w={155} h={45} />
            <KitchenBlock x={370} y={110} w={75} h={35} />
            <KitchenBlock x={460} y={110} w={65} h={35} withSink />
            {/* Men Toilet — 2 fixtures */}
            <ToiletFixture x={552} y={50} />
            <ToiletFixture x={552} y={110} />
            {/* Toilet — 1 fixture */}
            <ToiletFixture x={638} y={80} />
            {/* Top office — single desk */}
            <Desk x={710} y={70}  w={65} h={30} />
            {/* Meeting Room — long table + 6 chairs */}
            <MeetingTable x={840} y={65} w={120} h={60} />

            {/* HR Office — desk */}
            <Desk x={50}  y={210} w={85} h={36} />
            {/* Quality Manager — desk */}
            <Desk x={50}  y={315} w={85} h={36} />
            {/* Left office — desk */}
            <Desk x={50}  y={420} w={85} h={36} />

            {/* Open work area — 10 desks in 2 columns of 5 */}
            <DeskCluster x={195} y={190} rows={4} cols={2} w={85} h={42} />
            {/* Center office — desk */}
            <Desk x={225} y={430} w={120} h={40} />
            {/* Lab — four long workbenches */}
            <LabBench x={420} y={195} w={225} h={38} />
            <LabBench x={420} y={255} w={225} h={38} />
            <LabBench x={420} y={340} w={225} h={38} />
            <LabBench x={420} y={420} w={225} h={38} />

            {/* Right office — desk */}
            <Desk x={695} y={200} w={95} h={38} />
            {/* CEO secretary — desk */}
            <Desk x={695} y={320} w={95} h={38} />
            {/* Far-right office — desk */}
            <Desk x={840} y={200} w={125} h={38} />
            {/* EVP office — exec desk + meeting pair */}
            <Desk x={840} y={315} w={125} h={46} />
            <Desk x={840} y={410} w={125} h={32} />

            {/* Store (left) — shelves */}
            <rect x={45} y={525} width={110} height={45} fill="url(#shelves)" />
            {/* Stairs */}
            <rect x={195} y={525} width={110} height={45} fill="url(#stairtreads)" />
            <text x={250} y={562} textAnchor="middle" fontSize="8" fill="#07182FBB" fontWeight="500">
              ↑
            </text>
            {/* Reception counters */}
            <ReceptionCounter x={345} y={530} w={200} h={30} />
            <ReceptionCounter x={585} y={530} w={210} h={30} />
            {/* Store (right) */}
            <rect x={835} y={525} width={70} height={45} fill="url(#shelves)" />
            {/* Lift cabin */}
            <LiftCabin x={930} y={525} w={50} h={45} />

            {/* 4. DOORS — arc + gap at each room entry */}
            {doors.map((d, i) => (
              <DoorSwing key={`d-${i}`} {...d} />
            ))}

            {/* 5. LABELS */}
            {zones.map((zone) => (
              <text
                key={`lbl-${zone.id}`}
                x={zone.rect.x + zone.rect.w / 2}
                y={zone.rect.y + zone.rect.h / 2 + 4}
                textAnchor="middle"
                fontSize={zone.rect.w < 90 ? 9 : zone.rect.w < 160 ? 10 : 12}
                fontWeight="600"
                fill="#07182F"
                className="pointer-events-none select-none"
                direction={isRTL ? 'rtl' : 'ltr'}
                style={{ paintOrder: 'stroke', stroke: 'rgba(255,255,255,0.75)', strokeWidth: 3 }}
              >
                {t(zone.label)}
              </text>
            ))}

            {/* 6. INTERACTIVE OVERLAY — invisible click/hover targets, on top of furniture */}
            {zones.map((zone) => {
              const isActive = zone.id === activeId;
              return (
                <g key={`hit-${zone.id}`}>
                  <rect
                    x={zone.rect.x}
                    y={zone.rect.y}
                    width={zone.rect.w}
                    height={zone.rect.h}
                    fill="transparent"
                    role="button"
                    tabIndex={0}
                    aria-label={t(zone.label)}
                    aria-pressed={isActive}
                    onClick={() => setActiveId(zone.id)}
                    onMouseEnter={() => setActiveId(zone.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(zone.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  />
                  {isActive ? (
                    <rect
                      x={zone.rect.x - 1}
                      y={zone.rect.y - 1}
                      width={zone.rect.w + 2}
                      height={zone.rect.h + 2}
                      fill="transparent"
                      stroke="#05875D"
                      strokeWidth="3"
                      className="pointer-events-none"
                    />
                  ) : null}
                </g>
              );
            })}

            {/* 7. North arrow */}
            <g transform="translate(975, 25)">
              <circle r="10" fill="#FFF" stroke="#07182F" strokeWidth="1.2" />
              <path d="M 0,-7 L 3,4 L 0,1 L -3,4 Z" fill="#07182F" />
              <text y="4" textAnchor="middle" fontSize="7" fontWeight="700" fill="#07182F">N</text>
            </g>
          </svg>

          {/* Legend */}
          <ul className="mt-4 flex flex-wrap gap-4 list-none p-0 text-small text-navy-900/70">
            <LegendSwatch color="#193D70" tone="solid" label={{ en: 'Production', ar: 'الإنتاج' }} />
            <LegendSwatch color="#193D70" tone="light" label={{ en: 'Administration', ar: 'الإدارة' }} />
            <LegendSwatch color="#05875D" tone="light" label={{ en: 'Service', ar: 'الخدمات' }} />
            <LegendSwatch color="#05875D" tone="solid" label={{ en: 'Safety / exits', ar: 'السلامة والمخارج' }} />
          </ul>
        </div>
        <figcaption className="mt-3 text-small text-navy-900/50">
          {t({
            en: 'Ground-floor layout adapted from the approved architectural drawing. Not to scale.',
            ar: 'مخطط الطابق الأرضي مُستنَد من الرسم المعماري المعتمد. ليس بمقياس حقيقي.',
          })}
        </figcaption>
      </figure>

      {/* Zone detail */}
      <aside className="lg:col-span-4" aria-live="polite">
        <div className="sticky top-[calc(var(--nav-height)+16px)] rounded-md bg-ground-200/60 p-6">
          <span className="chapter-tag text-green">
            {t({ en: 'Selected zone', ar: 'المنطقة المحددة' })}
          </span>
          <h4 className="mt-3 text-h2 text-navy-900">{t(active.label)}</h4>
          <p className="mt-4 text-small leading-relaxed text-navy-900/75">{t(active.body)}</p>

          <ul className="mt-6 max-h-[360px] space-y-1 overflow-auto list-none p-0" aria-label={t({ en: 'All zones', ar: 'جميع المناطق' })}>
            {zones.map((zone) => {
              const on = zone.id === activeId;
              return (
                <li key={zone.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(zone.id)}
                    aria-pressed={on}
                    className={cn(
                      'flex w-full items-center justify-between gap-2 rounded-sm px-2 py-1.5 text-start text-small transition-colors',
                      on ? 'bg-navy-900 text-ground' : 'text-navy-900/70 hover:bg-ground',
                    )}
                  >
                    <span>{t(zone.label)}</span>
                    <span
                      className={cn('font-mono text-label uppercase', on ? 'text-ground/70' : 'text-navy-900/40')}
                      dir="ltr"
                    >
                      {zone.id}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </div>
  );
}

/* ── Furniture primitives ──────────────────────────────────────────────── */

const WALL_STROKE = '#07182F';

/** Single desk with a chair in front. */
function Desk({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={WALL_STROKE} strokeWidth="0.9" rx="1" />
      <circle cx={x + w / 2} cy={y + h + 7} r="6" fill="#FFFFFF" stroke={WALL_STROKE} strokeWidth="0.9" />
    </g>
  );
}

/** Grid of desks for an open office, 2-across row pairs with chair gaps. */
function DeskCluster({
  x,
  y,
  rows,
  cols,
  w,
  h,
}: {
  x: number;
  y: number;
  rows: number;
  cols: number;
  w: number;
  h: number;
}) {
  const gap = 10;
  return (
    <g pointerEvents="none">
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((_, c) => (
          <Desk
            key={`${r}-${c}`}
            x={x + c * (w + gap)}
            y={y + r * (h + gap + 16)}
            w={w}
            h={h}
          />
        )),
      )}
    </g>
  );
}

/** Long lab workbench with stools under it. */
function LabBench({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={WALL_STROKE} strokeWidth="0.9" rx="1" />
      {Array.from({ length: 5 }).map((_, i) => (
        <circle
          key={i}
          cx={x + (w * (i + 1)) / 6}
          cy={y + h + 7}
          r="5"
          fill="#FFFFFF"
          stroke={WALL_STROKE}
          strokeWidth="0.9"
        />
      ))}
    </g>
  );
}

/** Oval meeting table with chairs around. */
function MeetingTable({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g pointerEvents="none">
      <ellipse
        cx={x + w / 2}
        cy={y + h / 2}
        rx={w / 2}
        ry={h / 2}
        fill="#FFFFFF"
        stroke={WALL_STROKE}
        strokeWidth="1.1"
      />
      {[0.15, 0.5, 0.85].map((f, i) => (
        <circle
          key={`t-${i}`}
          cx={x + w * f}
          cy={y - 5}
          r="5"
          fill="#FFFFFF"
          stroke={WALL_STROKE}
          strokeWidth="0.9"
        />
      ))}
      {[0.15, 0.5, 0.85].map((f, i) => (
        <circle
          key={`b-${i}`}
          cx={x + w * f}
          cy={y + h + 5}
          r="5"
          fill="#FFFFFF"
          stroke={WALL_STROKE}
          strokeWidth="0.9"
        />
      ))}
    </g>
  );
}

function KitchenBlock({ x, y, w, h, withSink }: { x: number; y: number; w: number; h: number; withSink?: boolean }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={WALL_STROKE} strokeWidth="0.9" />
      {withSink ? (
        <>
          <rect x={x + 8} y={y + 6} width={28} height={h - 12} fill="none" stroke={WALL_STROKE} strokeWidth="0.9" rx="2" />
          <circle cx={x + 22} cy={y + h / 2} r="2" fill={WALL_STROKE} />
        </>
      ) : null}
    </g>
  );
}

function ToiletFixture({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <ellipse cx={x + 20} cy={y + 24} rx="14" ry="18" fill="#FFFFFF" stroke={WALL_STROKE} strokeWidth="0.9" />
      <rect x={x + 10} y={y + 2} width={20} height={9} fill="#FFFFFF" stroke={WALL_STROKE} strokeWidth="0.9" rx="1.5" />
    </g>
  );
}

function ReceptionCounter({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={WALL_STROKE} strokeWidth="0.9" rx="2" />
      <line x1={x + 8} y1={y + h - 4} x2={x + w - 8} y2={y + h - 4} stroke={WALL_STROKE} strokeWidth="0.7" />
    </g>
  );
}

function LiftCabin({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={WALL_STROKE} strokeWidth="0.9" />
      <line x1={x + 4} y1={y + 4} x2={x + w - 4} y2={y + h - 4} stroke={WALL_STROKE} strokeWidth="0.8" />
      <line x1={x + w - 4} y1={y + 4} x2={x + 4} y2={y + h - 4} stroke={WALL_STROKE} strokeWidth="0.8" />
    </g>
  );
}

/** Door arc + opening at a room's perimeter. */
function DoorSwing({
  cx,
  cy,
  radius,
  sweep,
  from,
}: {
  cx: number;
  cy: number;
  radius: number;
  sweep: 0 | 1 | number;
  from: number;
}) {
  // Draw a 90° arc from `from` degrees going sweep direction.
  const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180; // 0° = up
  const to = from + (sweep ? 90 : -90);
  const a1 = toRad(from);
  const a2 = toRad(to);
  const x1 = cx + radius * Math.cos(a1);
  const y1 = cy + radius * Math.sin(a1);
  const x2 = cx + radius * Math.cos(a2);
  const y2 = cy + radius * Math.sin(a2);
  return (
    <g pointerEvents="none">
      {/* Opening — small white gap on the wall */}
      <line x1={x1} y1={y1} x2={cx} y2={cy} stroke="#FFFFFF" strokeWidth="3" />
      {/* Door leaf */}
      <line x1={cx} y1={cy} x2={x1} y2={y1} stroke={WALL_STROKE} strokeWidth="0.9" />
      {/* Swing arc */}
      <path
        d={`M ${x1} ${y1} A ${radius} ${radius} 0 0 ${sweep} ${x2} ${y2}`}
        fill="none"
        stroke={WALL_STROKE}
        strokeWidth="0.7"
        strokeDasharray="2 2"
      />
    </g>
  );
}

function LegendSwatch({
  color,
  label,
  tone,
}: {
  color: string;
  label: Localized;
  tone: 'solid' | 'light';
}) {
  const { t } = useLanguage();
  return (
    <li className="inline-flex items-center gap-2">
      <span
        aria-hidden="true"
        className="inline-block h-3 w-3 rounded-sm"
        style={{
          backgroundColor: tone === 'light' ? `${color}1F` : color,
          border: `1px solid ${color}80`,
        }}
      />
      {t(label)}
    </li>
  );
}
