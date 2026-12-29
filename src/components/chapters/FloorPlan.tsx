import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import type { Localized } from '@/i18n/types';

interface Zone {
  id: string;
  /** SVG rectangle in a 1000×560 unit viewBox. */
  rect: { x: number; y: number; w: number; h: number };
  label: Localized;
  body: Localized;
  tone: 'production' | 'admin' | 'service' | 'safety';
}

/**
 * Site map — schematic ground-floor layout of a typical SAAK facility.
 *
 * The exact positions, zone sizes and amenity list are a REPRESENTATIVE
 * layout — docs/CONTENT-REVIEW.md flags "actual floor plan / amenity
 * positions" as PENDING confirmation from Admin / Facilities before
 * publication. Everything here renders from the Zone array so swapping
 * in the approved layout is a one-file change.
 *
 * Interaction: hover or click a zone to focus it; the right rail shows
 * its description. Keyboard-accessible: zones are focusable buttons.
 */
export function FloorPlan() {
  const { t, isRTL } = useLanguage();

  const zones: Zone[] = [
    {
      id: 'reception',
      rect: { x: 40, y: 40, w: 170, h: 130 },
      label: { en: 'Reception', ar: 'الاستقبال' },
      body: {
        en: 'Where every visitor and trainee signs in. Your badge is issued here on your first day.',
        ar: 'نقطة التسجيل لكل زائر ومتدرب. تُستلم بطاقتك هنا في اليوم الأول.',
      },
      tone: 'admin',
    },
    {
      id: 'admin',
      rect: { x: 40, y: 185, w: 170, h: 130 },
      label: { en: 'Admin & HR', ar: 'الإدارة والموارد البشرية' },
      body: {
        en: 'Admin office and the training coordinator. The place to raise any attendance, leave or paperwork question.',
        ar: 'مكتب الإدارة ومنسق التدريب. تواصل معهم لأي استفسار يخص الحضور أو الإجازة أو المستندات.',
      },
      tone: 'admin',
    },
    {
      id: 'meeting',
      rect: { x: 40, y: 330, w: 170, h: 100 },
      label: { en: 'Meeting Rooms', ar: 'قاعات الاجتماعات' },
      body: {
        en: 'Team meetings, trainee briefings and visitor presentations.',
        ar: 'اجتماعات الفرق وجلسات إحاطة المتدربين وعروض الزوار.',
      },
      tone: 'admin',
    },
    {
      id: 'workshop',
      rect: { x: 240, y: 40, w: 330, h: 180 },
      label: { en: 'Engineering Workshop', ar: 'ورشة الهندسة' },
      body: {
        en: 'Where design and repair work happens. Trainees work here under supervision.',
        ar: 'مكان التصميم وأعمال الإصلاح. يعمل المتدربون هنا تحت إشراف مباشر.',
      },
      tone: 'production',
    },
    {
      id: 'manufacturing',
      rect: { x: 240, y: 235, w: 330, h: 195 },
      label: { en: 'Manufacturing & Assembly', ar: 'التصنيع والتجميع' },
      body: {
        en: 'The production floor — pick-and-place, soldering, component assembly. PPE is required at every entrance.',
        ar: 'أرضية الإنتاج — التركيب واللحام وتجميع المكونات. معدات الوقاية الشخصية لازمة عند كل مدخل.',
      },
      tone: 'production',
    },
    {
      id: 'inspection',
      rect: { x: 600, y: 40, w: 230, h: 180 },
      label: { en: 'Inspection & QA', ar: 'الفحص والجودة' },
      body: {
        en: 'Finished boards and assemblies are tested here before release.',
        ar: 'تُختبر اللوحات والتجميعات هنا قبل اعتمادها.',
      },
      tone: 'production',
    },
    {
      id: 'storage',
      rect: { x: 600, y: 235, w: 230, h: 195 },
      label: { en: 'Component Storage', ar: 'مخزن المكونات' },
      body: {
        en: 'Controlled-access storage for parts and tools. Entry only with authorization.',
        ar: 'تخزين مقيّد للمكونات والأدوات. الدخول بتصريح فقط.',
      },
      tone: 'production',
    },
    {
      id: 'safety',
      rect: { x: 860, y: 40, w: 100, h: 190 },
      label: { en: 'Safety Station', ar: 'نقطة السلامة' },
      body: {
        en: 'PPE pick-up, first aid, fire extinguishers, emergency contacts.',
        ar: 'استلام معدات الوقاية، الإسعافات الأولية، طفايات الحريق، أرقام الطوارئ.',
      },
      tone: 'safety',
    },
    {
      id: 'assembly',
      rect: { x: 860, y: 245, w: 100, h: 185 },
      label: { en: 'Assembly Point', ar: 'نقطة التجمع' },
      body: {
        en: 'In an evacuation, everyone gathers here. Learn the route on day one.',
        ar: 'في حالات الإخلاء، يتجمع الجميع هنا. تعرّف على الطريق منذ اليوم الأول.',
      },
      tone: 'safety',
    },
    {
      id: 'breakroom',
      rect: { x: 240, y: 445, w: 320, h: 95 },
      label: { en: 'Break Room & Cafeteria', ar: 'غرفة الاستراحة والكافتيريا' },
      body: {
        en: 'Lunches, coffee, and informal conversations with colleagues.',
        ar: 'الغداء والقهوة والنقاشات غير الرسمية مع الزملاء.',
      },
      tone: 'service',
    },
    {
      id: 'prayer',
      rect: { x: 600, y: 445, w: 160, h: 95 },
      label: { en: 'Prayer Room', ar: 'مصلى' },
      body: {
        en: 'Available during prayer times for everyone on site.',
        ar: 'متاح في أوقات الصلاة لجميع من في الموقع.',
      },
      tone: 'service',
    },
    {
      id: 'parking',
      rect: { x: 790, y: 445, w: 170, h: 95 },
      label: { en: 'Parking & Entrance', ar: 'الموقف والمدخل' },
      body: {
        en: 'Staff and trainee parking, with the main entrance back to reception.',
        ar: 'مواقف الموظفين والمتدربين، ومدخل رئيسي يعود للاستقبال.',
      },
      tone: 'service',
    },
  ];

  const [activeId, setActiveId] = useState<string>(zones[0].id);
  const active = zones.find((z) => z.id === activeId) ?? zones[0];

  const toneBg = {
    production: { fill: '#E8EEF4', hover: '#D6E1EB', active: '#193D70' },
    admin: { fill: '#EFEFEA', hover: '#E2E2D8', active: '#193D70' },
    service: { fill: '#EDF1EE', hover: '#DDE7E1', active: '#05875D' },
    safety: { fill: '#E9F1EC', hover: '#D4E4D9', active: '#05875D' },
  } as const;

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-12">
      {/* SVG floor plan */}
      <figure className="lg:col-span-8">
        <div className="relative overflow-hidden rounded-md border border-navy-900/15 bg-ground-200/50 p-4">
          <svg
            viewBox="0 0 1000 580"
            role="group"
            aria-label={t({ en: 'Site floor plan', ar: 'مخطط الموقع' })}
            className="h-auto w-full"
          >
            {/* Perimeter */}
            <rect
              x="20"
              y="20"
              width="960"
              height="540"
              fill="transparent"
              stroke="#193D7033"
              strokeWidth="2"
              strokeDasharray="6 4"
            />

            {/* Corridor divider */}
            <line x1="220" y1="30" x2="220" y2="550" stroke="#193D7020" strokeWidth="1" strokeDasharray="2 3" />
            <line x1="580" y1="30" x2="580" y2="440" stroke="#193D7020" strokeWidth="1" strokeDasharray="2 3" />
            <line x1="840" y1="30" x2="840" y2="440" stroke="#193D7020" strokeWidth="1" strokeDasharray="2 3" />
            <line x1="30" y1="440" x2="970" y2="440" stroke="#193D7020" strokeWidth="1" strokeDasharray="2 3" />

            {zones.map((zone) => {
              const isActive = zone.id === activeId;
              const tc = toneBg[zone.tone];
              return (
                <g
                  key={zone.id}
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
                  className="cursor-pointer outline-none focus-visible:[--ring:1]"
                  style={{ transition: 'opacity 0.2s' }}
                >
                  <rect
                    x={zone.rect.x}
                    y={zone.rect.y}
                    width={zone.rect.w}
                    height={zone.rect.h}
                    rx="6"
                    ry="6"
                    fill={isActive ? tc.active : tc.fill}
                    stroke={isActive ? tc.active : '#193D7033'}
                    strokeWidth="1.5"
                  />
                  <text
                    x={zone.rect.x + zone.rect.w / 2}
                    y={zone.rect.y + zone.rect.h / 2 + 4}
                    textAnchor="middle"
                    fontSize="14"
                    fontWeight="600"
                    fill={isActive ? '#FAFAF8' : '#07182F'}
                    className="pointer-events-none select-none"
                    // When Arabic is active, flip text direction via CSS:
                    direction={isRTL ? 'rtl' : 'ltr'}
                  >
                    {t(zone.label)}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Legend */}
          <ul className="mt-4 flex flex-wrap gap-4 list-none p-0 text-small text-navy-900/70">
            <LegendSwatch color="#193D70" label={{ en: 'Production', ar: 'الإنتاج' }} />
            <LegendSwatch color="#193D70" label={{ en: 'Administration', ar: 'الإدارة' }} tone="light" />
            <LegendSwatch color="#05875D" label={{ en: 'Service', ar: 'الخدمات' }} tone="light" />
            <LegendSwatch color="#05875D" label={{ en: 'Safety', ar: 'السلامة' }} />
          </ul>
        </div>
        <figcaption className="mt-3 text-small text-navy-900/50">
          {t({
            en: 'Schematic layout for orientation. Drawing not to scale.',
            ar: 'مخطط توضيحي للتعرّف على المكان. الرسم ليس بمقياس حقيقي.',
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

          <ul className="mt-6 space-y-1 list-none p-0" aria-label={t({ en: 'All zones', ar: 'جميع المناطق' })}>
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
                      on
                        ? 'bg-navy-900 text-ground'
                        : 'text-navy-900/70 hover:bg-ground',
                    )}
                  >
                    <span>{t(zone.label)}</span>
                    <span
                      className={cn(
                        'font-mono text-label uppercase',
                        on ? 'text-ground/70' : 'text-navy-900/40',
                      )}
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

function LegendSwatch({
  color,
  label,
  tone = 'solid',
}: {
  color: string;
  label: Localized;
  tone?: 'solid' | 'light';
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
