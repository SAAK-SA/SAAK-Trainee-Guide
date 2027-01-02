import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import type { CardItem } from '@/data/content';
import {
  Award, Handshake, Lightbulb, Scale, Sparkle, ShieldCheck, Shield, Target, Cpu, Check,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  award: Award, handshake: Handshake, lightbulb: Lightbulb, scale: Scale,
  shield: Shield, shieldcheck: ShieldCheck, target: Target, cpu: Cpu,
  sparkle: Sparkle, check: Check,
};

interface ValuesCircuitProps {
  items: readonly CardItem[];
}

/**
 * ValuesCircuit — the company values as an interactive circuit board.
 *
 * Each value is a node wired to a central bus. Selecting a value lights
 * its trace with a travelling signal and reveals its explanation. Fully
 * keyboard-accessible; brand palette only; reduced-motion safe.
 */
export function ValuesCircuit({ items }: ValuesCircuitProps) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
      {/* Node grid */}
      <ul className="relative grid list-none grid-cols-2 gap-4 p-0">
        {items.map((item, i) => {
          const Icon = ICONS[item.icon] ?? Sparkle;
          const on = i === active;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={on}
                className={cn(
                  'group relative flex w-full items-center gap-4 overflow-hidden rounded-xl border p-5 text-start transition-all duration-300 ease-editorial',
                  on
                    ? 'border-green bg-green/[0.06] shadow-[0_18px_40px_-24px_rgba(5,135,93,0.45)]'
                    : 'border-navy-900/12 bg-ground hover:border-green/40 hover:-translate-y-0.5',
                )}
              >
                {/* trace stub */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute bottom-0 h-[3px] transition-all duration-500 ltr:left-5 rtl:right-5',
                    on ? 'w-[60%] bg-green' : 'w-6 bg-navy-900/15',
                  )}
                />
                <span
                  className={cn(
                    'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg transition-colors duration-300',
                    on ? 'bg-green text-ground' : 'bg-green/10 text-green ring-1 ring-green/20',
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className={cn('text-h3 transition-colors', on ? 'text-green' : 'text-navy-900')}>
                  {t(item.title)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Detail panel with animated signal spine */}
      <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-navy-900/12 bg-navy-950 p-8 text-ground on-dark">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(140deg, #07182F 0%, #0A2342 100%)' }} />
        {/* signal spine */}
        <svg aria-hidden="true" viewBox="0 0 400 200" className="absolute inset-0 h-full w-full opacity-40" fill="none" preserveAspectRatio="xMidYMid slice">
          <path d="M-10 40 H120 V110 H260 V60 H410" stroke="#2C5490" strokeWidth="1.5" />
          <path key={active} d="M-10 40 H120 V110 H260 V60 H410" stroke="#05875D" strokeWidth="2.5" strokeDasharray="520" className="values-signal" />
          <circle cx="260" cy="60" r="4" fill="#19D084" />
        </svg>
        <p className="chapter-tag text-green">{t({ en: 'Value', ar: 'قيمة' })}</p>
        <h4 key={`${active}-t`} className="values-reveal mt-3 font-sans text-[1.6rem] font-semibold text-ground">{t(current.title)}</h4>
        <p key={`${active}-b`} className="values-reveal mt-4 max-w-reading text-lead text-ground/80" style={{ animationDelay: '80ms' }}>{t(current.body)}</p>
      </div>
    </div>
  );
}
