import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import type { CardItem, FactRow, ListItem } from '@/data/content';
import {
  Award, Badge, Briefcase, Building2, Camera, Check, ClipboardList, Clock,
  Compass, Cpu, Eye, Flag, GraduationCap, Handshake, HardHat, Info,
  Lightbulb, Lock, Mail, Map, MessageSquare, Monitor, Phone, Route,
  Scale, Search, Shield, Sparkle, Target, User, Users, Wrench, Zap,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  compass: Compass, cpu: Cpu, route: Route, building: Building2, scale: Scale,
  shield: Shield, info: Info, mail: Mail, flag: Flag, clock: Clock,
  badge: Badge, users: Users, wrench: Wrench, clipboard: ClipboardList,
  zap: Zap, hardhat: HardHat, eye: Eye, phone: Phone, map: Map,
  target: Target, award: Award, sparkle: Sparkle, handshake: Handshake,
  lightbulb: Lightbulb, lock: Lock, camera: Camera, monitor: Monitor,
  briefcase: Briefcase, graduation: GraduationCap, search: Search,
  message: MessageSquare, check: Check, user: User,
};

/** Small corner circuit trace, drawn into card corners as a brand accent. */
function CardCircuit({ dark }: { dark: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 80"
      className="pointer-events-none absolute -right-2 -top-2 h-20 w-20 opacity-[0.12] transition-opacity duration-500 group-hover:opacity-30"
      fill="none"
      stroke={dark ? '#19D084' : '#05875D'}
      strokeWidth="1.5"
    >
      <path d="M80 20 H52 V48 H30" />
      <circle cx="30" cy="48" r="3" fill={dark ? '#19D084' : '#05875D'} stroke="none" />
      <path d="M80 36 H66 V12" />
      <circle cx="66" cy="12" r="2.5" fill={dark ? '#19D084' : '#05875D'} stroke="none" />
    </svg>
  );
}

interface BeatsProps {
  items: readonly CardItem[];
  tone?: 'light' | 'dark';
  columns?: 2 | 3 | 4;
}

/** Icon-led elevated card grid for a chapter's subsections (CONDUCT, SAFETY, …). */
export function Beats({ items, tone = 'light', columns = 2 }: BeatsProps) {
  const { t } = useLanguage();
  const isDark = tone === 'dark';

  const gridCols =
    columns === 4
      ? 'md:grid-cols-2 lg:grid-cols-4'
      : columns === 3
        ? 'md:grid-cols-3'
        : 'md:grid-cols-2';

  return (
    <ol className={cn('mt-12 grid gap-6 list-none p-0', gridCols)}>
      {items.map((item, idx) => {
        const Icon = ICONS[item.icon] ?? Sparkle;
        return (
          <li
            key={item.id}
            className={cn(
              'group relative flex flex-col gap-4 overflow-hidden rounded-xl border p-6 transition-all duration-300 ease-editorial hover:-translate-y-1.5',
              isDark
                ? 'border-white/10 bg-white/[0.035] hover:border-green/40 hover:bg-white/[0.06]'
                : 'border-navy-900/10 bg-ground hover:border-green/45 hover:shadow-[0_18px_40px_-20px_rgba(5,135,93,0.35)]',
            )}
          >
            <CardCircuit dark={isDark} />
            {/* index + icon row */}
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  'inline-flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105',
                  isDark
                    ? 'bg-green/15 text-green ring-1 ring-green/25'
                    : 'bg-green/10 text-green ring-1 ring-green/20',
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span
                className={cn('font-mono text-small font-semibold tabular-nums', isDark ? 'text-green/70' : 'text-green/60')}
                dir="ltr"
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>
            <h4 className={cn('relative text-h2', isDark ? 'text-ground' : 'text-navy-900')}>
              {t(item.title)}
            </h4>
            <p className={cn('relative max-w-reading text-lead', isDark ? 'text-ground/75' : 'text-navy-900/70')}>
              {t(item.body)}
            </p>
            {/* bottom accent line that grows on hover */}
            <span
              aria-hidden="true"
              className="mt-auto block h-px w-10 origin-left bg-green transition-all duration-300 group-hover:w-20"
            />
          </li>
        );
      })}
    </ol>
  );
}

interface PointsProps {
  intro?: { en: string; ar: string };
  items: readonly ListItem[];
  tone?: 'light' | 'dark';
}

/** Numbered points as elevated rows (EXPERIENCE, PROPERTY, CONFIDENTIALITY…). */
export function Points({ intro, items, tone = 'light' }: PointsProps) {
  const { t } = useLanguage();
  const isDark = tone === 'dark';
  return (
    <div className="mt-10">
      {intro ? (
        <p className={cn('max-w-reading text-lead font-medium', isDark ? 'text-ground/90' : 'text-navy-900')}>
          {t(intro)}
        </p>
      ) : null}
      <ol className="mt-8 grid gap-4 list-none p-0 md:grid-cols-2">
        {items.map((item, idx) => (
          <li
            key={item.id}
            className={cn(
              'group flex items-start gap-4 rounded-lg border p-5 transition-all duration-300 ease-editorial hover:-translate-y-0.5',
              isDark
                ? 'border-white/10 bg-white/[0.03] hover:border-green/35 hover:bg-white/[0.055]'
                : 'border-navy-900/10 bg-ground hover:border-green/40 hover:shadow-[0_14px_30px_-20px_rgba(5,135,93,0.35)]',
            )}
          >
            <span
              className={cn(
                'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-small font-semibold tabular-nums transition-transform duration-300 group-hover:scale-105',
                isDark ? 'bg-green/15 text-green ring-1 ring-green/25' : 'bg-green/10 text-green ring-1 ring-green/20',
              )}
              dir="ltr"
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span className={cn('pt-1 text-small leading-relaxed', isDark ? 'text-ground/85' : 'text-navy-900/80')}>
              {t(item.text)}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

interface FactsProps {
  rows: readonly FactRow[];
  tone?: 'light' | 'dark';
}

/** Key/value rows as elevated cards (CONTACT). */
export function Facts({ rows, tone = 'light' }: FactsProps) {
  const { t } = useLanguage();
  const isDark = tone === 'dark';
  return (
    <dl className="mt-8 grid gap-3">
      {rows.map((row) => (
        <div
          key={row.id}
          className={cn(
            'group grid grid-cols-1 items-center gap-2 overflow-hidden rounded-lg border p-5 transition-all duration-300 md:grid-cols-[200px_1fr] md:gap-6',
            isDark
              ? 'border-white/10 bg-white/[0.03] hover:border-green/35'
              : 'border-navy-900/10 bg-ground hover:border-green/40 hover:shadow-[0_14px_30px_-22px_rgba(5,135,93,0.35)]',
          )}
        >
          <dt className="flex items-center gap-3">
            <span aria-hidden="true" className="h-4 w-1 rounded-full bg-green transition-all duration-300 group-hover:h-6" />
            <span
              className={cn(
                'font-mono text-label uppercase tracking-[0.18em]',
                isDark ? 'text-ground/60' : 'text-navy-900/55',
              )}
            >
              {t(row.label)}
            </span>
          </dt>
          <dd className={cn('text-lead font-medium', isDark ? 'text-ground' : 'text-navy-900')}>
            {t(row.value)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
