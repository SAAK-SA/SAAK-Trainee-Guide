import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { X, ZoomIn, ZoomOut, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import { HOTSPOTS, KIND_COLORS, type Hotspot, type FacilityKind } from '@/data/floorPlan';

/** Native image size (2000 × 1414). The SVG uses this as its viewBox so
 *  the hotspot coordinates stay in the drawing's own coordinate space. */
const IMG_W = 2000;
const IMG_H = 1414;

/**
 * Interactive floor plan — Chapter 01 "Explore Your Workplace".
 *
 * Shows the approved architectural drawing (with measurements removed)
 * as the base, with colour-coded hotspots on the facilities trainees
 * need to know: key offices, reception, restrooms, kitchen and the
 * emergency stair. Click any hotspot to see the department name and a
 * short description in a side panel (bottom sheet on mobile).
 *
 * Controls: zoom in, zoom out, pan (drag), reset view, fullscreen.
 * Fully bilingual via <LanguageContext>; the layout is NOT mirrored
 * when the site is in Arabic — physical orientation stays constant.
 */
export function FloorPlan() {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0, panX: 0, panY: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const selected = HOTSPOTS.find((h) => h.id === selectedId) ?? null;
  const base = import.meta.env.BASE_URL;

  const select = (h: Hotspot) => setSelectedId(h.id);
  const close = () => setSelectedId(null);

  // ── Zoom / pan
  const clampZoom = (z: number) => Math.min(3, Math.max(0.6, z));
  const zoomIn = () => setZoom((z) => clampZoom(z + 0.25));
  const zoomOut = () => setZoom((z) => clampZoom(z - 0.25));
  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const beginPan = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-no-pan]')) return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    setDragging(true);
    setDragOrigin({ x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y });
  };
  const movePan = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setPan({ x: dragOrigin.panX + (e.clientX - dragOrigin.x), y: dragOrigin.panY + (e.clientY - dragOrigin.y) });
  };
  const endPan = () => setDragging(false);

  // ── Fullscreen
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };
  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative isolate overflow-hidden rounded-md border border-navy-900/15 bg-ground',
        isFullscreen && 'h-screen w-screen',
      )}
      style={{ minHeight: isFullscreen ? '100vh' : 540 }}
    >
      {/* Map canvas — pan via drag on wrapper */}
      <div
        className={cn('relative h-full w-full select-none', dragging ? 'cursor-grabbing' : 'cursor-grab')}
        onPointerDown={beginPan}
        onPointerMove={movePan}
        onPointerUp={endPan}
        onPointerCancel={endPan}
        style={{ padding: isFullscreen ? '24px' : '12px' }}
      >
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: '50% 50%',
            transition: dragging ? 'none' : 'transform 220ms ease',
          }}
        >
          <svg
            viewBox={`0 0 ${IMG_W} ${IMG_H}`}
            role="group"
            aria-label={t({ en: 'Interactive floor plan', ar: 'مخطط المكان التفاعلي' })}
            className="h-auto w-full"
          >
            {/* 1. Floor-plan image (measurements already removed) */}
            <image
              href={`${base}images/floor-plan.webp`}
              x={0}
              y={0}
              width={IMG_W}
              height={IMG_H}
              preserveAspectRatio="xMidYMid meet"
            />

            {/* 2. Colour-tinted hotspots for essential facilities */}
            {HOTSPOTS.map((h) => {
              const isSelected = h.id === selectedId;
              const isHovered = h.id === hoveredId;
              const c = KIND_COLORS[h.kind];
              return (
                <g key={h.id} data-no-pan>
                  <rect
                    x={h.rect.x}
                    y={h.rect.y}
                    width={h.rect.w}
                    height={h.rect.h}
                    rx={8}
                    ry={8}
                    fill={isSelected ? `${c.active}CC` : c.fill}
                    stroke={isSelected || isHovered ? c.active : c.stroke}
                    strokeWidth={isSelected ? 6 : isHovered ? 4 : 2.5}
                    style={{ transition: 'fill 180ms ease, stroke-width 150ms ease' }}
                    className={cn(
                      'cursor-pointer outline-none',
                      // Pulse for emergency exit to draw attention
                      h.kind === 'exit' && !isSelected && 'floor-plan-pulse',
                    )}
                    role="button"
                    tabIndex={0}
                    aria-label={t(h.label)}
                    aria-pressed={isSelected}
                    onClick={() => select(h)}
                    onMouseEnter={() => setHoveredId(h.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(h.id)}
                    onBlur={() => setHoveredId(null)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        select(h);
                      }
                    }}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Zoom / reset / fullscreen controls */}
      <div
        data-no-pan
        className="absolute end-4 top-4 z-10 flex flex-col gap-1 rounded-md border border-navy-900/10 bg-ground/92 p-1 shadow-sm backdrop-blur-sm"
      >
        <ControlBtn label={t({ en: 'Zoom in', ar: 'تكبير' })} onClick={zoomIn}>
          <ZoomIn className="h-4 w-4" strokeWidth={1.8} />
        </ControlBtn>
        <ControlBtn label={t({ en: 'Zoom out', ar: 'تصغير' })} onClick={zoomOut}>
          <ZoomOut className="h-4 w-4" strokeWidth={1.8} />
        </ControlBtn>
        <ControlBtn label={t({ en: 'Reset view', ar: 'إعادة الضبط' })} onClick={resetView}>
          <RotateCcw className="h-4 w-4" strokeWidth={1.8} />
        </ControlBtn>
        <ControlBtn
          label={t({ en: isFullscreen ? 'Exit fullscreen' : 'Fullscreen', ar: isFullscreen ? 'الخروج من ملء الشاشة' : 'ملء الشاشة' })}
          onClick={toggleFullscreen}
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" strokeWidth={1.8} />
          ) : (
            <Maximize2 className="h-4 w-4" strokeWidth={1.8} />
          )}
        </ControlBtn>
      </div>

      {/* Legend */}
      <div
        data-no-pan
        className="absolute bottom-4 start-4 z-10 flex flex-wrap items-center gap-3 rounded-md border border-navy-900/10 bg-ground/92 px-3 py-2 text-small text-navy-900/75 shadow-sm backdrop-blur-sm"
      >
        {(Object.entries(KIND_COLORS) as [FacilityKind, (typeof KIND_COLORS)[FacilityKind]][]).map(([k, c]) => (
          <span key={k} className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-3 w-3 rounded-sm"
              style={{ backgroundColor: c.fill.replace('0.14', '0.6'), border: `1.5px solid ${c.active}` }}
            />
            {t(c.label)}
          </span>
        ))}
      </div>

      {/* Info panel (desktop: side; mobile: bottom sheet) */}
      {selected ? <RoomPanel room={selected} onClose={close} /> : null}
    </div>
  );
}

function ControlBtn({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      data-no-pan
      className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-navy-900/80 transition-colors hover:bg-navy-900/8 hover:text-navy-900"
    >
      {children}
    </button>
  );
}

function RoomPanel({ room, onClose }: { room: Hotspot; onClose: () => void }) {
  const { t } = useLanguage();
  const c = KIND_COLORS[room.kind];
  return (
    <aside
      data-no-pan
      role="dialog"
      aria-label={t(room.label)}
      className={cn(
        'absolute top-4 end-16 z-20 w-[320px] max-w-[calc(100%-96px)] rounded-md border border-navy-900/10 bg-ground p-5 shadow-sm',
        'max-md:bottom-0 max-md:end-0 max-md:start-0 max-md:top-auto max-md:mx-auto max-md:w-full max-md:max-w-none max-md:rounded-b-none max-md:rounded-t-xl',
      )}
      style={{ animation: 'floor-panel-in 220ms ease-out' }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="chapter-tag inline-flex items-center gap-2" style={{ color: c.active }}>
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: c.active }} />
            {t(c.label)}
          </p>
          <h4 className="mt-2 text-h2 text-navy-900">{t(room.label)}</h4>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t({ en: 'Close', ar: 'إغلاق' })}
          className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-navy-900/70 transition-colors hover:bg-navy-900/8 hover:text-navy-900"
        >
          <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
      <p className="mt-4 text-small leading-relaxed text-navy-900/75">{t(room.body)}</p>
    </aside>
  );
}
