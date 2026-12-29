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

interface BeatsProps {
  items: readonly CardItem[];
  tone?: 'light' | 'dark';
  columns?: 2 | 3 | 4;
}

/** Icon-led card grid for a chapter's subsections (CONDUCT, SAFETY, …). */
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
    <ol className={cn('mt-10 grid gap-x-10 gap-y-12 list-none p-0', gridCols)}>
      {items.map((item) => {
        const Icon = ICONS[item.icon] ?? Sparkle;
        return (
          <li key={item.id} className="flex flex-col gap-4">
            <span
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-md',
                isDark ? 'border border-white/15 text-green' : 'bg-green/10 text-green',
              )}
            >
              <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h4 className={cn('text-h2', isDark ? 'text-ground' : 'text-navy-900')}>
              {t(item.title)}
            </h4>
            <p className={cn('max-w-reading text-lead', isDark ? 'text-ground/75' : 'text-navy-900/70')}>
              {t(item.body)}
            </p>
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

/** Numbered points list for intro + items blocks (EXPERIENCE, PROPERTY…). */
export function Points({ intro, items, tone = 'light' }: PointsProps) {
  const { t } = useLanguage();
  const isDark = tone === 'dark';
  return (
    <div className="mt-10">
      {intro ? (
        <p className={cn('text-lead font-medium', isDark ? 'text-ground/90' : 'text-navy-900')}>
          {t(intro)}
        </p>
      ) : null}
      <ol className="mt-5 grid gap-3 list-none p-0 md:grid-cols-2">
        {items.map((item, idx) => (
          <li key={item.id} className="flex items-start gap-4 border-t border-current/15 py-3">
            <span
              className={cn(
                'mt-0.5 shrink-0 font-mono text-label uppercase tracking-[0.18em]',
                isDark ? 'text-green' : 'text-green',
              )}
              dir="ltr"
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
            <span className={cn('text-small leading-relaxed', isDark ? 'text-ground/80' : 'text-navy-900/80')}>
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

/** Key/value rows (CONTACT). */
export function Facts({ rows, tone = 'light' }: FactsProps) {
  const { t } = useLanguage();
  const isDark = tone === 'dark';
  return (
    <dl className={cn('grid gap-0 border-t', isDark ? 'border-white/15' : 'border-navy-900/15')}>
      {rows.map((row) => (
        <div
          key={row.id}
          className={cn(
            'grid grid-cols-1 gap-2 border-b py-4 md:grid-cols-[180px_1fr] md:gap-6',
            isDark ? 'border-white/15' : 'border-navy-900/15',
          )}
        >
          <dt
            className={cn(
              'font-mono text-label uppercase tracking-[0.18em]',
              isDark ? 'text-ground/60' : 'text-navy-900/55',
            )}
          >
            {t(row.label)}
          </dt>
          <dd className={cn('text-small font-medium', isDark ? 'text-ground' : 'text-navy-900')}>
            {t(row.value)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
