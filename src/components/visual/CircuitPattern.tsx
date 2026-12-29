import { useId } from 'react';
import { cn } from '@/lib/cn';

interface CircuitPatternProps {
  /** Optional CSS class for the wrapping svg. */
  className?: string;
  /** Stroke color for the traces. */
  color?: string;
  /** Opacity 0..1. Defaults to 0.18. */
  opacity?: number;
  /** When true, traces animate drawing in on mount. */
  animated?: boolean;
}

/**
 * PCB-trace decorative background — reusable brand motif.
 *
 * Renders a semi-random grid of horizontal and vertical traces with
 * small nodes where they meet, inspired by SAAK's electronic
 * manufacturing identity. Pure SVG; pattern-tileable so it costs one
 * tiny element regardless of coverage.
 *
 * When `animated` is on, uses CSS stroke-dashoffset to draw the traces
 * in; respects prefers-reduced-motion via the shared global rule.
 */
export function CircuitPattern({
  className,
  color = '#193D70',
  opacity = 0.18,
  animated = false,
}: CircuitPatternProps) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 200 200"
    >
      <defs>
        <pattern id={`pcb-${id}`} x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
          <g stroke={color} strokeWidth="0.8" fill="none" opacity={opacity}>
            {/* Horizontal + vertical traces with 45° turns */}
            <path d="M0 20 L25 20 L30 15 L55 15 L60 20 L80 20" className={animated ? 'circuit-trace' : undefined} />
            <path d="M0 50 L15 50 L20 55 L45 55 L50 50 L80 50" className={animated ? 'circuit-trace' : undefined} />
            <path d="M0 70 L20 70 L25 65 L55 65 L60 70 L80 70" className={animated ? 'circuit-trace' : undefined} />
            <path d="M20 0 L20 10 L15 15 L15 40 L20 45 L20 80" className={animated ? 'circuit-trace' : undefined} />
            <path d="M55 0 L55 10 L60 15 L60 40 L55 45 L55 80" className={animated ? 'circuit-trace' : undefined} />
          </g>
          <g fill={color} opacity={opacity * 1.3}>
            {/* Nodes at intersections */}
            <circle cx="20" cy="20" r="1.4" />
            <circle cx="55" cy="15" r="1.4" />
            <circle cx="55" cy="65" r="1.4" />
            <circle cx="20" cy="50" r="1.4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#pcb-${id})`} />
    </svg>
  );
}
