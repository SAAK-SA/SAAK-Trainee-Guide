/**
 * Marquee — adapted from Magic UI (MIT License)
 * https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/marquee.tsx
 *
 * Infinite-loop scrolling ribbon. Pure CSS — no runtime cost beyond the
 * animation itself. Perfect for a thin brand ribbon of training keywords,
 * company values or milestone labels.
 *
 * Keyframes `marquee` / `marquee-vertical` are declared in index.css.
 */
import { type ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/cn';

interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
  className?: string;
  /** Reverse scroll direction. */
  reverse?: boolean;
  /** Pause when hovered or focused inside. */
  pauseOnHover?: boolean;
  /** Vertical scroll instead of horizontal. */
  vertical?: boolean;
  /** Number of times to duplicate the children. */
  repeat?: number;
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  const repeatCount = Math.max(0, Math.floor(repeat));
  return (
    <div
      {...props}
      // Force LTR flow so the translate math stays seamless even when the
      // page is in Arabic (RTL) — otherwise the loop leaves a visible gap.
      dir="ltr"
      className={cn(
        'group flex gap-[var(--marquee-gap,1rem)] overflow-hidden p-2',
        vertical ? 'flex-col' : 'flex-row',
        className,
      )}
      style={{ ['--marquee-duration' as string]: '40s' }}
    >
      {Array.from({ length: repeatCount }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          className={cn(
            'flex shrink-0 justify-start gap-[var(--marquee-gap,1rem)] motion-reduce:animate-none',
            vertical ? 'flex-col animate-marquee-vertical' : 'flex-row animate-marquee',
            pauseOnHover &&
              'group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]',
            reverse && '[animation-direction:reverse]',
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
