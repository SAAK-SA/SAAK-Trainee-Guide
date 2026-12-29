/**
 * BorderBeam — adapted from Magic UI (MIT License) for Tailwind v3.
 * https://github.com/magicuidesign/magicui/blob/main/apps/www/registry/magicui/border-beam.tsx
 *
 * Animated gradient "beam" that traces the inner border of its parent.
 * Place inside a positioned container with rounded corners; the beam
 * follows the container's shape.
 */
import { motion, type MotionStyle, type Transition } from 'motion/react';
import { cn } from '@/lib/cn';

interface BorderBeamProps {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  transition?: Transition;
  className?: string;
  style?: React.CSSProperties;
  reverse?: boolean;
  initialOffset?: number;
  borderWidth?: number;
}

export function BorderBeam({
  className,
  size = 60,
  delay = 0,
  duration = 6,
  colorFrom = '#05875D',
  colorTo = '#193D70',
  transition,
  style,
  reverse = false,
  initialOffset = 0,
  borderWidth = 1.5,
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit]"
      style={{
        borderWidth: `${borderWidth}px`,
        borderStyle: 'solid',
        borderColor: 'transparent',
        WebkitMask:
          'linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)',
        WebkitMaskComposite: 'xor',
        mask: 'linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)',
        maskComposite: 'exclude',
      }}
    >
      <motion.div
        className={cn('absolute aspect-square motion-reduce:hidden', className)}
        style={
          {
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
            ...style,
          } as MotionStyle
        }
        initial={{ offsetDistance: `${initialOffset}%` }}
        animate={{
          offsetDistance: reverse
            ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
            : [`${initialOffset}%`, `${100 + initialOffset}%`],
        }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
          delay: -delay,
          ...transition,
        }}
      />
    </div>
  );
}
