import { useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';

interface SignalFieldProps {
  className?: string;
  /** Node + trace color. */
  color?: string;
  /** Traveling-pulse color. */
  pulseColor?: string;
  /** Node density divisor — higher = fewer nodes. Default 22000. */
  density?: number;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Pulse {
  a: number; // from node index
  b: number; // to node index
  t: number; // 0..1 progress
  speed: number;
}

/**
 * SignalField — a bespoke animated circuit network.
 *
 * Nodes drift slowly; nearby nodes link with faint traces; light pulses
 * travel along those traces like signals on a board. The field gently
 * leans toward the cursor. Canvas-based, DPR-aware, pauses off-screen
 * and honours reduced-motion. This is the brand's "living PCB" hero.
 */
export function SignalField({
  className,
  color = '#193D70',
  pulseColor = '#05875D',
  density = 22000,
}: SignalFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let raf = 0;
    let inView = true;
    const mouse = { x: -9999, y: -9999 };
    const LINK_DIST = 150;

    const hexToRgb = (hex: string) => {
      const m = hex.replace('#', '');
      return {
        r: parseInt(m.slice(0, 2), 16),
        g: parseInt(m.slice(2, 4), 16),
        b: parseInt(m.slice(4, 6), 16),
      };
    };
    const c = hexToRgb(color);
    const p = hexToRgb(pulseColor);

    const build = () => {
      const rect = container.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(14, Math.min(60, Math.floor((w * h) / density)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
      }));
      pulses = [];
    };

    const spawnPulse = () => {
      if (nodes.length < 2) return;
      const a = Math.floor(Math.random() * nodes.length);
      // find a nearby node
      let b = -1;
      let best = LINK_DIST;
      for (let i = 0; i < nodes.length; i++) {
        if (i === a) continue;
        const d = Math.hypot(nodes[a].x - nodes[i].x, nodes[a].y - nodes[i].y);
        if (d < best) {
          best = d;
          b = i;
        }
      }
      if (b >= 0) pulses.push({ a, b, t: 0, speed: 0.006 + Math.random() * 0.012 });
    };

    let lastSpawn = 0;
    const draw = (time: number) => {
      if (!inView) {
        raf = requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, w, h);

      // update + move nodes (lean toward cursor)
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 220 && dist > 0.1) {
          n.x += (dx / dist) * 0.25;
          n.y += (dy / dist) * 0.25;
        }
      }

      // traces
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < LINK_DIST) {
            const alpha = (1 - d / LINK_DIST) * 0.4;
            // right-angle "PCB" routing: horizontal then vertical
            ctx.strokeStyle = `rgba(${c.r},${c.g},${c.b},${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${c.r},${c.g},${c.b},0.8)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // spawn + draw pulses
      if (!reduce && time - lastSpawn > 450 && pulses.length < 14) {
        spawnPulse();
        lastSpawn = time;
      }
      pulses = pulses.filter((pl) => pl.t <= 1);
      for (const pl of pulses) {
        pl.t += pl.speed;
        const na = nodes[pl.a];
        const nb = nodes[pl.b];
        if (!na || !nb) continue;
        // travel along the L-path (horizontal then vertical)
        const midT = 0.5;
        let px: number;
        let py: number;
        if (pl.t < midT) {
          const k = pl.t / midT;
          px = na.x + (nb.x - na.x) * k;
          py = na.y;
        } else {
          const k = (pl.t - midT) / (1 - midT);
          px = nb.x;
          py = na.y + (nb.y - na.y) * k;
        }
        const glow = ctx.createRadialGradient(px, py, 0, px, py, 7);
        glow.addColorStop(0, `rgba(${p.r},${p.g},${p.b},0.95)`);
        glow.addColorStop(1, `rgba(${p.r},${p.g},${p.b},0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},1)`;
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const ro = new ResizeObserver(build);
    ro.observe(container);
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[entries.length - 1]?.isIntersecting ?? true;
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    build();
    window.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, [color, pulseColor, density]);

  return (
    <div ref={containerRef} className={cn('h-full w-full', className)}>
      <canvas ref={canvasRef} className="pointer-events-none h-full w-full" />
    </div>
  );
}
