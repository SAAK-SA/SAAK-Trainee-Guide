import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import type { CardItem } from '@/data/content';
import {
  Building2, Users, Briefcase, Search, MessageSquare, Compass as CompassIcon,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  building: Building2, users: Users, briefcase: Briefcase,
  search: Search, message: MessageSquare,
};

interface JourneyCompassProps {
  items: readonly CardItem[];
}

/**
 * JourneyCompass — the training on-ramp as a navigable compass.
 *
 * A navy dial with a green needle that rotates toward the selected stage;
 * the stages sit as illuminated stations beside it. Selecting a stage
 * turns the needle and reveals the stage detail. Keyboard-accessible,
 * brand palette, reduced-motion safe (needle still turns, no idle motion).
 */
export function JourneyCompass({ items }: JourneyCompassProps) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const total = items.length;
  const current = items[active] ?? items[0];
  // spread stages over a 280° fan; needle points to the active one
  const needle = -140 + (active / Math.max(1, total - 1)) * 280;

  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
      {/* Compass dial */}
      <div className="relative mx-auto w-full max-w-[340px]">
        <svg viewBox="0 0 300 300" className="w-full" role="img" aria-label="Training journey compass">
          <defs>
            <radialGradient id="dial" cx="50%" cy="42%" r="65%">
              <stop offset="0%" stopColor="#0E2A4E" />
              <stop offset="100%" stopColor="#07182F" />
            </radialGradient>
          </defs>
          <circle cx="150" cy="150" r="140" fill="url(#dial)" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
          <circle cx="150" cy="150" r="118" fill="none" stroke="rgba(5,135,93,0.25)" strokeWidth="1" />
          {/* ticks */}
          {Array.from({ length: 48 }).map((_, i) => {
            const a = (i * 7.5 - 90) * (Math.PI / 180);
            const r1 = 138, r2 = i % 4 === 0 ? 124 : 131;
            return (
              <line key={i}
                x1={150 + r1 * Math.cos(a)} y1={150 + r1 * Math.sin(a)}
                x2={150 + r2 * Math.cos(a)} y2={150 + r2 * Math.sin(a)}
                stroke="rgba(255,255,255,0.25)" strokeWidth={i % 4 === 0 ? 2 : 1} />
            );
          })}
          {/* stage markers on the fan */}
          {items.map((_, i) => {
            const deg = -140 + (i / Math.max(1, total - 1)) * 280;
            const a = (deg - 90) * (Math.PI / 180);
            const on = i === active;
            return (
              <circle key={i} cx={150 + 100 * Math.cos(a)} cy={150 + 100 * Math.sin(a)} r={on ? 7 : 4}
                fill={on ? '#19D084' : 'rgba(5,135,93,0.5)'} />
            );
          })}
          {/* needle */}
          <g style={{ transformOrigin: '150px 150px', transform: `rotate(${needle}deg)`, transition: 'transform 900ms cubic-bezier(0.22,1,0.36,1)' }}>
            <polygon points="150,40 143,150 157,150" fill="#05875D" />
            <polygon points="150,260 143,150 157,150" fill="rgba(255,255,255,0.4)" />
          </g>
          <circle cx="150" cy="150" r="10" fill="#07182F" stroke="#05875D" strokeWidth="2.5" />
          {/* active number */}
          <text x="150" y="235" textAnchor="middle" className="font-mono" fontSize="20" fill="#19D084">
            {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </text>
        </svg>
      </div>

      {/* Stages */}
      <div>
        <ul className="grid list-none gap-3 p-0">
          {items.map((item, i) => {
            const Icon = ICONS[item.icon] ?? CompassIcon;
            const on = i === active;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={cn(
                    'group flex w-full items-center gap-4 rounded-xl border p-4 text-start transition-all duration-300 ease-editorial',
                    on
                      ? 'border-green bg-green/[0.06] shadow-[0_16px_36px_-24px_rgba(5,135,93,0.5)]'
                      : 'border-navy-900/12 bg-ground hover:border-green/40 hover:-translate-y-0.5',
                  )}
                >
                  <span className={cn('inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-mono text-small font-semibold', on ? 'bg-green text-ground' : 'bg-green/10 text-green ring-1 ring-green/20')} dir="ltr">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <Icon className={cn('h-5 w-5 shrink-0', on ? 'text-green' : 'text-navy-900/50')} strokeWidth={1.8} aria-hidden="true" />
                  <span className={cn('text-h3', on ? 'text-green' : 'text-navy-900')}>{t(item.title)}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p key={active} className="values-reveal mt-6 max-w-reading text-lead text-navy-900/75">{t(current.body)}</p>
      </div>
    </div>
  );
}
