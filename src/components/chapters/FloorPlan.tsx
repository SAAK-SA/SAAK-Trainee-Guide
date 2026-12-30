import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { X, ZoomIn, ZoomOut, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import { FLOOR_PLAN_IMAGE, IMG_W, IMG_H, LEGEND, LEGEND_ACCENT, HOTSPOTS, type Hotspot } from '@/data/floorPlan';

/**
 * Interactive floor plan — Chapter 01 "Explore Your Workplace".
 *
 * Shows the approved, colour-coded architectural drawing as the base.
 * A legend maps every colour on the drawing to the facility it marks
 * (offices, restrooms, kitchen, reception, shared facilities). The map
 * scales to fit the screen (never cropped); zoom, pan and fullscreen let
 * the reader inspect any corner. Bilingual; the physical orientation of
 * the drawing is kept constant (not mirrored) in Arabic.
 */
export function FloorPlan() {
  const { t } = useLanguage();
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0, panX: 0, panY: 0 });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const base = import.meta.env.BASE_URL;
  const selected = HOTSPOTS.find((h) => h.id === selectedId) ?? null;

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
        'relative isolate flex flex-col overflow-hidden rounded-xl border border-navy-900/15 bg-ground',
        isFullscreen ? 'h-screen w-screen' : 'h-[clamp(440px,76vh,820px)]',
      )}
    >
      {/* Map canvas — pan via drag on wrapper */}
      <div
        className={cn('relative flex h-full w-full select-none items-center justify-center', dragging ? 'cursor-grabbing' : 'cursor-grab')}
        onPointerDown={beginPan}
        onPointerMove={movePan}
        onPointerUp={endPan}
        onPointerCancel={endPan}
        style={{ padding: isFullscreen ? '24px' : '14px' }}
      >
        <div
          className="flex h-full w-full items-center justify-center"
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
            preserveAspectRatio="xMidYMid meet"
            className="h-full w-full"
          >
            <image href={`${base}${FLOOR_PLAN_IMAGE}`} x={0} y={0} width={IMG_W} height={IMG_H} preserveAspectRatio="xMidYMid meet" />
            {HOTSPOTS.map((h) => {
              const isSelected = h.id === selectedId;
              const isHovered = h.id === hoveredId;
              const accent = LEGEND_ACCENT[h.legend] ?? '#05875D';
              return (
                <rect
                  key={h.id}
                  data-no-pan
                  x={h.rect.x}
                  y={h.rect.y}
                  width={h.rect.w}
                  height={h.rect.h}
                  rx={10}
                  ry={10}
                  fill={isSelected ? `${accent}26` : 'transparent'}
                  stroke={isSelected || isHovered ? accent : 'transparent'}
                  strokeWidth={isSelected ? 7 : 5}
                  className="cursor-pointer outline-none"
                  style={{ transition: 'fill 160ms ease, stroke 160ms ease' }}
                  role="button"
                  tabIndex={0}
                  aria-label={t(h.label)}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(h.id)}
                  onMouseEnter={() => setHoveredId(h.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(h.id)}
                  onBlur={() => setHoveredId(null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(h.id);
                    }
                  }}
                />
              );
            })}
          </svg>
        </div>
      </div>

      {/* Tap hint — fades out once a room is open */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-1/2 top-4 z-10 -translate-x-1/2 rounded-pill border border-green/25 bg-ground/92 px-4 py-2 text-small font-medium text-navy-900/80 shadow-sm backdrop-blur-sm transition-opacity duration-300',
          selected ? 'opacity-0' : 'opacity-100',
        )}
      >
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-green" />
          {t({ en: 'Tap any coloured room to see what it is', ar: 'انقر على أي غرفة ملوّنة لمعرفة ما هي' })}
        </span>
      </div>

      {/* Zoom / reset / fullscreen controls */}
      <div
        data-no-pan
        className="absolute end-4 top-4 z-10 flex flex-col gap-1 rounded-lg border border-navy-900/10 bg-ground/92 p-1 shadow-sm backdrop-blur-sm"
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
          {isFullscreen ? <Minimize2 className="h-4 w-4" strokeWidth={1.8} /> : <Maximize2 className="h-4 w-4" strokeWidth={1.8} />}
        </ControlBtn>
      </div>

      {/* Legend (دليل) — colour key for the drawing */}
      <div
        data-no-pan
        className="absolute bottom-4 start-4 end-4 z-10 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-lg border border-navy-900/10 bg-ground/92 px-4 py-3 text-small text-navy-900/80 shadow-sm backdrop-blur-sm"
      >
        <span className="chapter-tag text-green">{t({ en: 'Legend', ar: 'دليل الألوان' })}</span>
        {LEGEND.map((item) => (
          <span key={item.id} className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-3.5 w-3.5 rounded-sm border border-navy-900/20"
              style={{ backgroundColor: item.color }}
            />
            <span className="font-medium text-navy-900">{t(item.label)}</span>
          </span>
        ))}
      </div>

      {/* Info panel (desktop: side; mobile: bottom sheet) */}
      {selected ? <RoomPanel room={selected} onClose={() => setSelectedId(null)} /> : null}
    </div>
  );
}

function RoomPanel({ room, onClose }: { room: Hotspot; onClose: () => void }) {
  const { t } = useLanguage();
  const accent = LEGEND_ACCENT[room.legend] ?? '#05875D';
  return (
    <aside
      data-no-pan
      role="dialog"
      aria-label={t(room.label)}
      className={cn(
        'absolute top-4 start-4 z-20 w-[320px] max-w-[calc(100%-32px)] rounded-xl border border-navy-900/10 bg-ground p-5 shadow-crisp',
        'max-md:bottom-20 max-md:top-auto',
      )}
      style={{ animation: 'floor-panel-in 220ms ease-out' }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="chapter-tag inline-flex items-center gap-2" style={{ color: accent }}>
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: accent }} />
            {t({ en: 'Facility', ar: 'مرفق' })}
          </p>
          <h4 className="mt-2 text-h2 text-navy-900">{t(room.label)}</h4>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t({ en: 'Close', ar: 'إغلاق' })}
          className="inline-flex h-8 w-8 items-center justify-center rounded-pill text-navy-900/70 transition-colors hover:bg-navy-900/8 hover:text-navy-900"
        >
          <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
      <p className="mt-4 text-small leading-relaxed text-navy-900/75">{t(room.body)}</p>
    </aside>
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
