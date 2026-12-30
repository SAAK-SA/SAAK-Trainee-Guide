import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ZoomIn, ZoomOut, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import { FLOOR_PLAN_IMAGE, LEGEND } from '@/data/floorPlan';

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

  const containerRef = useRef<HTMLDivElement>(null);
  const base = import.meta.env.BASE_URL;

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
          <img
            src={`${base}${FLOOR_PLAN_IMAGE}`}
            alt={t({ en: 'SAAK facility floor plan', ar: 'مخطط مقرّ ساك' })}
            draggable={false}
            className="max-h-full max-w-full object-contain"
            style={{ pointerEvents: 'none' }}
          />
        </div>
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
