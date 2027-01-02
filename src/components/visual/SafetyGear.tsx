import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import type { CardItem } from '@/data/content';
import { ShieldCheck, HardHat, Glasses, Map, Flag, type LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  shield: ShieldCheck, hardhat: HardHat, eye: Glasses, glasses: Glasses,
  map: Map, flag: Flag,
};

interface SafetyGearProps {
  items: readonly CardItem[];
}

/**
 * SafetyGear — an interactive protective-equipment scene.
 *
 * A white hard hat and safety glasses float over a soft-blue field; they
 * drift apart (exploded view) when a practice is selected, and the
 * relevant piece lights up while its instruction is revealed. Vector
 * illustration (not a photo); brand-safe; reduced-motion safe.
 */
export function SafetyGear({ items }: SafetyGearProps) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];
  const exploded = active > 0; // drift apart once the reader engages
  const glassesLit = /eye|glass|ppe|protect|معدات|نظار/i.test(`${current?.icon} ${t(current?.title ?? { en: '', ar: '' })}`);

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-center">
      {/* Gear stage */}
      <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl" style={{ background: 'radial-gradient(120% 100% at 50% 20%, #EAF2FA 0%, #DCE8F4 55%, #CEDEEE 100%)' }}>
        <svg viewBox="0 0 320 300" className="h-[300px] w-full max-w-[420px]" role="img" aria-label="Safety helmet and protective glasses">
          {/* soft ground shadow */}
          <ellipse cx="160" cy="262" rx="96" ry="14" fill="rgba(25,61,112,0.16)" />

          {/* Hard hat */}
          <g style={{ transform: exploded ? 'translateY(-16px)' : 'translateY(0)', transition: 'transform 700ms cubic-bezier(0.34,1.56,0.64,1)' }}>
            <ellipse cx="160" cy="150" rx="96" ry="26" fill="#FFFFFF" stroke="#C9D6E4" strokeWidth="2" />
            <path d="M74 150 A86 86 0 0 1 246 150 Z" fill="#FFFFFF" stroke="#C9D6E4" strokeWidth="2" />
            <path d="M120 96 Q160 82 200 96" fill="none" stroke="#05875D" strokeWidth="5" strokeLinecap="round" />
            <path d="M160 80 V150" stroke="#E2E9F1" strokeWidth="4" />
            <path d="M126 86 V150 M194 86 V150" stroke="#EDF2F7" strokeWidth="3" />
            <ellipse cx="160" cy="110" rx="34" ry="30" fill="rgba(5,135,93,0.10)" />
          </g>

          {/* Safety glasses */}
          <g style={{ transform: exploded ? 'translateY(20px)' : 'translateY(0)', transition: 'transform 700ms cubic-bezier(0.34,1.56,0.64,1) 60ms' }}>
            <g opacity={glassesLit ? 1 : 0.92}>
              <rect x="96" y="196" width="58" height="34" rx="16" fill="rgba(180,214,240,0.55)" stroke={glassesLit ? '#05875D' : '#9FB9D6'} strokeWidth="3" />
              <rect x="166" y="196" width="58" height="34" rx="16" fill="rgba(180,214,240,0.55)" stroke={glassesLit ? '#05875D' : '#9FB9D6'} strokeWidth="3" />
              <path d="M154 206 q6 -6 12 0" fill="none" stroke={glassesLit ? '#05875D' : '#9FB9D6'} strokeWidth="3" />
              <path d="M96 204 L78 198 M224 204 L242 198" stroke={glassesLit ? '#05875D' : '#9FB9D6'} strokeWidth="3" strokeLinecap="round" />
              <rect x="104" y="201" width="18" height="8" rx="4" fill="rgba(255,255,255,0.7)" />
              <rect x="174" y="201" width="18" height="8" rx="4" fill="rgba(255,255,255,0.7)" />
            </g>
          </g>
        </svg>
      </div>

      {/* Practices */}
      <div>
        <ul className="grid list-none gap-3 p-0">
          {items.map((item, i) => {
            const Icon = ICONS[item.icon] ?? ShieldCheck;
            const on = i === active;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={cn(
                    'group flex w-full items-center gap-4 rounded-xl border p-4 text-start transition-all duration-300 ease-editorial',
                    on ? 'border-green bg-green/[0.06] shadow-[0_16px_36px_-24px_rgba(5,135,93,0.5)]'
                       : 'border-navy-900/12 bg-ground hover:border-green/40 hover:-translate-y-0.5',
                  )}
                >
                  <span className={cn('inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg', on ? 'bg-green text-ground' : 'bg-green/10 text-green ring-1 ring-green/20')}>
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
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
