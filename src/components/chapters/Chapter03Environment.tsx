import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { CHAPTERS, REDESIGN_UI } from '@/data/chapters';
import { CONDUCT, PROPERTY, COMPLIANCE } from '@/data/content';
import { cn } from '@/lib/cn';
import { Beats, Points } from './Beats';
import { CircuitPattern } from '@/components/visual/CircuitPattern';
import { BorderBeam } from '@/components/magic/BorderBeam';
import type { Localized } from '@/i18n/types';

const chapter = CHAPTERS[2];

interface Hotspot {
  id: string;
  top: string;
  left: string;
  label: Localized;
  body: Localized;
}

/**
 * Chapter 03 — Inside the Factory (Version 3).
 *
 * Cinematic opening: full-bleed PCB conveyor photograph with interactive
 * hotspots. Scroll continues into a three-image editorial strip showing
 * the manufacturing journey, then the approved conduct / property /
 * compliance beats on a dark industrial plate.
 */
export function Chapter03Environment() {
  const { t, isRTL } = useLanguage();
  const base = import.meta.env.BASE_URL;
  const [activeId, setActiveId] = useState<string>('component');

  const hotspots: Hotspot[] = [
    {
      id: 'board',
      top: '70%',
      left: '34%',
      label: { en: 'The board', ar: 'اللوحة' },
      body: {
        en: 'A finished PCB moves down the conveyor after assembly, ready for the next quality step.',
        ar: 'لوحة طابعة منتهية تنتقل على الحزام الناقل بعد التجميع، جاهزة للخطوة التالية في الجودة.',
      },
    },
    {
      id: 'component',
      top: '32%',
      left: '48%',
      label: { en: 'The component', ar: 'المكوّن' },
      body: {
        en: 'Precision electronic components — relays, controllers, passives — placed to the millimetre.',
        ar: 'مكوّنات إلكترونية دقيقة — مُرحّلات، متحكّمات، عناصر سلبية — تُركَّب بدقّة الملّيمتر.',
      },
    },
    {
      id: 'conveyor',
      top: '18%',
      left: '14%',
      label: { en: 'The rail', ar: 'السكّة' },
      body: {
        en: 'The rail that keeps every board aligned as it travels through pick-and-place stations.',
        ar: 'السكّة التي تحافظ على استقامة كل لوحة أثناء انتقالها بين محطات التركيب الآلي.',
      },
    },
  ];

  const active = hotspots.find((h) => h.id === activeId) ?? hotspots[0];

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className="relative isolate w-full bg-navy-950 text-ground on-dark"
    >
      {/* ═══ HERO — full-bleed PCB conveyor + hotspots ═══ */}
      <div className="relative flex min-h-[100svh] w-full items-end overflow-hidden">
        <img
          src={`${base}images/pcb-conveyor.webp`}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          style={{ filter: 'contrast(1.1) saturate(1.1)' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background: 'linear-gradient(180deg, rgba(4,10,24,0.5) 0%, rgba(4,10,24,0.2) 35%, rgba(4,10,24,0.9) 100%)',
          }}
        />

        {hotspots.map((h) => (
          <HotspotMarker
            key={h.id}
            hotspot={h}
            active={h.id === activeId}
            onSelect={() => setActiveId(h.id)}
            isRTL={isRTL}
          />
        ))}

        <div className={cn('absolute bottom-24 z-20 max-w-sm md:max-w-md', isRTL ? 'right-6 md:right-10' : 'left-6 md:left-10')}>
          <div className="relative overflow-hidden rounded-md border border-white/15 bg-navy-950/75 p-5 backdrop-blur-md">
            <BorderBeam size={80} duration={7} colorFrom="#05875D" colorTo="#19D084" borderWidth={1.5} />
            <p className="chapter-tag text-green">{t({ en: 'Hotspot', ar: 'نقطة تفاعلية' })}</p>
            <h4 className="mt-2 text-h2 text-ground">{t(active.label)}</h4>
            <p className="mt-2 text-small text-ground/80">{t(active.body)}</p>
          </div>
        </div>

        <div className="relative z-10 w-full pb-28 pt-[calc(var(--nav-height)+16px)]">
          <div className="shell">
            <div className={cn('max-w-xl md:ms-auto md:max-w-2xl', isRTL ? 'md:text-right' : 'md:text-left')}>
              <p className="inline-flex items-center gap-3 text-label uppercase text-ground/70">
                <span className="inline-block h-px w-10 bg-green" />
                <span>{t(REDESIGN_UI.productName)}</span>
                <span aria-hidden="true">·</span>
                <span>{t({ en: 'Chapter Three', ar: 'الفصل الثالث' })}</span>
              </p>
              <h2
                id={`${chapter.id}-title`}
                className="mt-6 font-sans font-bold leading-[0.95] text-ground"
                style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', letterSpacing: '-0.025em', textShadow: '0 4px 24px rgba(0,0,0,0.4)' }}
              >
                {t({ en: 'Inside the factory.', ar: 'داخل المصنع.' })}
              </h2>
              <p className="mt-6 max-w-xl text-lead text-ground/80">
                {t({
                  en: 'Where precision electronic systems are designed, placed and tested — the workplace you will experience every day.',
                  ar: 'حيث تُصمَّم الأنظمة الإلكترونية الدقيقة وتُركَّب وتُختبر — بيئة العمل التي ستعيشها كل يوم.',
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ EDITORIAL STRIP — three manufacturing stages ═══ */}
      <div className="bg-navy-950 pt-20">
        <div className="shell">
          <span className="chapter-tag text-ground/60">
            {t({ en: '03 / Manufacturing', ar: '٠٣ / التصنيع' })}
          </span>
          <h3
            className="mt-4 max-w-reading font-sans text-ground"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.015em' }}
          >
            {t({
              en: 'From component to completed board, in three steps.',
              ar: 'من المكوّن إلى اللوحة المنتهية في ثلاث خطوات.',
            })}
          </h3>
        </div>

        <div className="mt-12 grid gap-1 md:grid-cols-3">
          {[
            { img: 'pcb-assembly.webp',  tag: '01', title: { en: 'Assembly',   ar: 'التجميع' }, body: { en: 'Precision placement of every chip, relay and passive component on the board.',           ar: 'تركيب دقيق لكل شريحة ومُرحّل ومكوّن سلبي على اللوحة.' } },
            { img: 'pcb-soldering.webp', tag: '02', title: { en: 'Soldering',  ar: 'اللحام' },  body: { en: 'Focused rework and fine soldering with hot-air stations under magnified inspection.', ar: 'عمل دقيق وإعادة لحام تحت محطات الهواء الساخن والفحص المكبّر.' } },
            { img: 'pcb-macro.webp',     tag: '03', title: { en: 'Inspection', ar: 'الفحص' },   body: { en: 'The finished board travels through inspection before it earns its serial number.',    ar: 'تمرّ اللوحة المنتهية بالفحص قبل أن تحصل على رقمها التسلسلي.' } },
          ].map((stage) => (
            <figure key={stage.tag} className="group relative overflow-hidden bg-black">
              <img
                src={`${base}images/${stage.img}`}
                alt=""
                loading="lazy"
                className="h-[62vh] w-full object-cover transition-transform duration-[1200ms] ease-editorial group-hover:scale-[1.04]"
                style={{ filter: 'contrast(1.05)' }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{ background: 'linear-gradient(180deg, rgba(4,10,24,0.05) 0%, rgba(4,10,24,0.85) 100%)' }}
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="chapter-tag text-green">{stage.tag}</p>
                <h4 className="mt-2 text-h2 text-ground">{t(stage.title)}</h4>
                <p className="mt-2 max-w-xs text-small text-ground/80">{t(stage.body)}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* ═══ CONDUCT + hours block ═══ */}
      <div id={`${chapter.id}-conduct`} className="relative overflow-hidden bg-navy-950 pb-20 pt-24">
        <CircuitPattern
          className={cn('absolute inset-y-0 w-[32%]', isRTL ? 'right-0' : 'left-0')}
          color="#05875D"
          opacity={0.22}
        />
        <div className="shell relative">
          <span className="chapter-tag text-ground/60">{t(CONDUCT.eyebrow)}</span>
          <h3
            className="mt-4 max-w-reading font-sans text-ground"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', fontWeight: 600, lineHeight: 1.25 }}
          >
            {t({ en: 'How we show up, every day.', ar: 'كيف نحضر، كل يوم.' })}
          </h3>
          <p className="mt-8 max-w-reading text-lead text-ground/80">{t(CONDUCT.lead)}</p>
          <Beats items={CONDUCT.items} tone="dark" columns={3} />

          <div className="mt-16 flex flex-col gap-6 rounded-md border border-white/15 bg-white/5 p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="chapter-tag text-green">{t(CONDUCT.hoursLabel)}</span>
              <p className="mt-2 text-h2 text-ground">{t(CONDUCT.hoursDays)}</p>
            </div>
            <p className="font-mono text-lead text-ground/85">{t(CONDUCT.hoursTime)}</p>
          </div>
        </div>
      </div>

      {/* ═══ PROPERTY + COMPLIANCE ═══ */}
      <div id={`${chapter.id}-property`} className="bg-navy-950 pb-20 pt-10">
        <div className="shell">
          <span className="chapter-tag text-ground/60">{t(PROPERTY.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading font-sans text-ground" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', fontWeight: 600, lineHeight: 1.25 }}>
            {t(PROPERTY.title)}
          </h3>
          <p className="mt-6 max-w-reading text-lead text-ground/80">{t(PROPERTY.lead)}</p>
          <Points intro={PROPERTY.listIntro} items={PROPERTY.items} tone="dark" />
        </div>
      </div>

      <div id={`${chapter.id}-compliance`} className="bg-navy-950 pb-[var(--space-chapter)] pt-10">
        <div className="shell">
          <span className="chapter-tag text-ground/60">{t(COMPLIANCE.eyebrow)}</span>
          <h3 className="mt-4 max-w-reading font-sans text-ground" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', fontWeight: 600, lineHeight: 1.25 }}>
            {t(COMPLIANCE.title)}
          </h3>
          <p className="mt-6 max-w-reading text-lead text-ground/80">{t(COMPLIANCE.lead)}</p>
          <Points intro={COMPLIANCE.listIntro} items={COMPLIANCE.items} tone="dark" />
        </div>
      </div>
    </section>
  );
}

function HotspotMarker({
  hotspot,
  active,
  onSelect,
  isRTL,
}: {
  hotspot: Hotspot;
  active: boolean;
  onSelect: () => void;
  isRTL: boolean;
}) {
  const { t } = useLanguage();
  const style: React.CSSProperties = { top: hotspot.top };
  if (isRTL) style.right = hotspot.left;
  else style.left = hotspot.left;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-label={t(hotspot.label)}
      className="group absolute z-10 outline-none"
      style={style}
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full">
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-0 rounded-full border transition-all',
            active ? 'border-green bg-green/30' : 'border-green/60 bg-green/15',
          )}
        />
        <span
          aria-hidden="true"
          className={cn('absolute inset-[-6px] rounded-full border border-green/50', active && 'animate-ping')}
        />
        <span className="relative h-2.5 w-2.5 rounded-full bg-green" />
      </span>
    </button>
  );
}
