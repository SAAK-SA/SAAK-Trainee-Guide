import { useEffect, useRef, useState } from 'react';

interface ConfidentialityLockProps {
  className?: string;
}

/**
 * ConfidentialityLock — a metallic padlock that latches shut on view,
 * with a green signal pulse running through the surrounding circuit.
 * Signals "information, secured". Draws once in view; reduced-motion
 * shows the locked resting state.
 */
export function ConfidentialityLock({ className }: ConfidentialityLockProps) {
  const ref = useRef<SVGSVGElement>(null);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setLocked(true); return; }
    const io = new IntersectionObserver(
      (e) => { if (e[e.length - 1]?.isIntersecting) { setLocked(true); io.disconnect(); } },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 260 260" className={className} role="img" aria-label="Confidentiality lock">
      {/* circuit traces */}
      <g stroke="#2C5490" strokeWidth="1.5" fill="none">
        <path d="M10 60 H60 V120" />
        <path d="M250 70 H200 V130" />
        <path d="M20 210 H70" />
        <path d="M240 200 H190" />
      </g>
      <g fill="none" stroke="#05875D" strokeWidth="2" strokeDasharray="120" style={{ strokeDashoffset: locked ? 0 : 120, transition: 'stroke-dashoffset 1100ms ease-out 300ms' }}>
        <path d="M10 60 H60 V120" />
        <path d="M250 70 H200 V130" />
      </g>
      {[[60,120],[200,130],[70,210],[190,200]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="4" fill={locked ? '#19D084' : 'rgba(5,135,93,0.4)'} style={{ transition: 'fill 500ms ease 600ms' }} />
      ))}

      {/* shackle — swings/lifts up when open, drops into body when locked */}
      <g style={{ transformOrigin: '130px 120px', transform: locked ? 'translateY(0)' : 'translateY(-14px)', transition: 'transform 700ms cubic-bezier(0.34,1.56,0.64,1) 200ms' }}>
        <path d="M95 120 V92 a35 35 0 0 1 70 0 V120" fill="none" stroke="#9FB3C8" strokeWidth="14" strokeLinecap="round" />
      </g>

      {/* body */}
      <rect x="78" y="118" width="104" height="92" rx="14" fill="#193D70" stroke="#05875D" strokeWidth="2.5" />
      <rect x="78" y="118" width="104" height="92" rx="14" fill="url(#locksheen)" opacity="0.25" />
      <defs>
        <linearGradient id="locksheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#193D70" />
        </linearGradient>
      </defs>
      {/* keyhole */}
      <circle cx="130" cy="150" r="9" fill="#05875D" />
      <rect x="126" y="156" width="8" height="22" rx="3" fill="#05875D" />
      {/* lock pulse ring */}
      {locked && (
        <circle cx="130" cy="164" r="60" fill="none" stroke="#19D084" strokeWidth="2" className="lock-pulse" />
      )}
    </svg>
  );
}
