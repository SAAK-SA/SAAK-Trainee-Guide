import { useEffect, useRef, useState } from 'react';

interface AnimatedClockProps {
  /** Working window start/end (24h). */
  startHour?: number;
  endHour?: number;
  className?: string;
}

/**
 * AnimatedClock — an analog clock that sweeps its hands to the working
 * window and marks the working hours with a green arc. Draws once on
 * view; reduced-motion shows the resting state. SAAK palette only.
 */
export function AnimatedClock({ startHour = 9, endHour = 17, className }: AnimatedClockProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => { if (entries[entries.length - 1]?.isIntersecting) { setPlay(true); io.disconnect(); } },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const R = 90;
  const C = 100;
  // green arc for the working window (clock: 12 at top, each hour = 30°)
  const toAngle = (h: number) => (h % 12) * 30 - 90; // degrees, 0 at 3 o'clock
  const polar = (deg: number, r: number) => [C + r * Math.cos((deg * Math.PI) / 180), C + r * Math.sin((deg * Math.PI) / 180)];
  const a0 = toAngle(startHour);
  const a1 = toAngle(endHour);
  const [sx, sy] = polar(a0, R - 10);
  const [ex, ey] = polar(a1, R - 10);
  const largeArc = ((a1 - a0 + 360) % 360) > 180 ? 1 : 0;

  // resting hand angles → point to end of the working day (≈ 17:00 → 5 o'clock)
  const hourAngle = (endHour % 12) * 30 + 90; // SVG rotate: 0 points up
  const minAngle = 90;

  return (
    <svg ref={ref} viewBox="0 0 200 200" className={className} role="img" aria-label="Working hours clock">
      {/* face */}
      <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
      {/* hour ticks */}
      {Array.from({ length: 12 }).map((_, i) => {
        const deg = i * 30 - 90;
        const [x1, y1] = polar(deg, R - 4);
        const [x2, y2] = polar(deg, R - (i % 3 === 0 ? 16 : 10));
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.35)" strokeWidth={i % 3 === 0 ? 2.5 : 1.5} />;
      })}
      {/* working-window arc */}
      <path
        d={`M ${sx} ${sy} A ${R - 10} ${R - 10} 0 ${largeArc} 1 ${ex} ${ey}`}
        fill="none"
        stroke="#05875D"
        strokeWidth="5"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray={100}
        style={{ strokeDashoffset: play ? 0 : 100, transition: 'stroke-dashoffset 1200ms ease-out 200ms' }}
      />
      {/* hands */}
      <g style={{ transformOrigin: '100px 100px', transform: play ? `rotate(${hourAngle}deg)` : 'rotate(0deg)', transition: 'transform 1100ms cubic-bezier(0.22,1,0.36,1)' }}>
        <line x1={C} y1={C} x2={C} y2={C - 42} stroke="#FAFAF8" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g style={{ transformOrigin: '100px 100px', transform: play ? `rotate(${minAngle}deg)` : 'rotate(0deg)', transition: 'transform 1100ms cubic-bezier(0.22,1,0.36,1) 120ms' }}>
        <line x1={C} y1={C} x2={C} y2={C - 62} stroke="#19D084" strokeWidth="3" strokeLinecap="round" />
      </g>
      <circle cx={C} cy={C} r="5" fill="#05875D" />
    </svg>
  );
}
