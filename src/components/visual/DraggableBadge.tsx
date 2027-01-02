import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

/**
 * DraggableBadge — the hanging trainee ID card.
 *
 * Swings gently at rest; the reader can grab it with cursor or finger and
 * it follows, tilting naturally, then springs back to its resting swing
 * when released. Honours reduced-motion (no idle sway; drag still works).
 */
export function DraggableBadge() {
  const { t } = useLanguage();
  const base = import.meta.env.BASE_URL;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<{ active: boolean; x: number; y: number; rot: number }>({
    active: false,
    x: 0,
    y: 0,
    rot: 0,
  });
  const origin = useRef({ px: 0, py: 0 });

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    origin.current = { px: e.clientX, py: e.clientY };
    setDrag((d) => ({ ...d, active: true }));
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    setDrag((d) => {
      if (!d.active) return d;
      const dx = e.clientX - origin.current.px;
      const dy = e.clientY - origin.current.py;
      // constrain travel; rotation follows horizontal pull like a real lanyard
      const x = Math.max(-120, Math.min(120, dx));
      const y = Math.max(-40, Math.min(90, dy));
      const rot = Math.max(-22, Math.min(22, dx * 0.16));
      return { active: true, x, y, rot };
    });
  };
  const onUp = () => setDrag({ active: false, x: 0, y: 0, rot: 0 });

  return (
    <div ref={wrapRef} className="relative flex select-none flex-col items-center">
      {/* lanyard */}
      <span aria-hidden="true" className="h-16 w-[3px] rounded-full bg-gradient-to-b from-navy-900/70 to-navy-900/30" />
      <span aria-hidden="true" className="-mt-1 h-3 w-6 rounded-sm border border-navy-900/40 bg-ground" />
      <div
        role="img"
        aria-label={t({ en: 'SAAK trainee ID card — drag me', ar: 'بطاقة المتدرب في ساك — اسحبني' })}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className={drag.active ? 'cursor-grabbing touch-none' : 'badge-sway cursor-grab touch-none'}
        style={{
          transformOrigin: 'top center',
          transform: `translate(${drag.x}px, ${drag.y}px) rotate(${drag.rot}deg)`,
          transition: drag.active ? 'none' : 'transform 700ms cubic-bezier(0.22,1,0.36,1)',
          willChange: 'transform',
        }}
      >
        <img
          src={`${base}images/trainee-id.webp`}
          alt=""
          draggable={false}
          loading="lazy"
          className="pointer-events-none w-[230px] rounded-2xl shadow-[0_28px_60px_-24px_rgba(4,13,28,0.6)]"
        />
      </div>
    </div>
  );
}
