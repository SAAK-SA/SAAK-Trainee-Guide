import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { X, Navigation, ZoomIn, ZoomOut, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import { ROOMS, CORRIDORS, type Room, type FacilityIcon as FacilityIconId } from '@/data/floorPlan';

/**
 * Interactive floor plan — Chapter 01 "Explore Your Workplace".
 *
 * Trainee-facing orientation map. Rooms are click-/hover-interactive;
 * selecting one opens a side panel with the department name and a
 * short description, plus a "Show Route" button that animates a
 * dashed green path from the main reception through the corridors to
 * the room's door — never through walls or private rooms.
 *
 * Controls: zoom in, zoom out, pan (drag), reset view, fullscreen.
 * Fully bilingual via <LanguageContext>; the layout is NOT mirrored
 * when the site is in Arabic — physical orientation stays constant.
 *
 * Interactive permissions, labels and routes live in
 * src/data/floorPlan.ts so content changes are a one-file edit.
 */
export function FloorPlan() {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showingRoute, setShowingRoute] = useState(false);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0, panX: 0, panY: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const routePathRef = useRef<SVGPathElement>(null);

  const selected = ROOMS.find((r) => r.id === selectedId) ?? null;

  // --- Selection / routing ------------------------------------------------
  const select = (room: Room) => {
    if (!room.interactive) return;
    setSelectedId(room.id);
    setShowingRoute(false);
  };

  const closePanel = () => {
    setSelectedId(null);
    setShowingRoute(false);
  };

  // Re-trigger the dash animation whenever a new route starts
  useEffect(() => {
    if (!showingRoute || !routePathRef.current || !selected?.route) return;
    const path = routePathRef.current;
    const length = path.getTotalLength();
    path.style.transition = 'none';
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    // Force reflow so the transition picks up the new starting offset
    void path.getBoundingClientRect();
    path.style.transition = 'stroke-dashoffset 1600ms cubic-bezier(0.22, 1, 0.36, 1)';
    path.style.strokeDashoffset = '0';
  }, [showingRoute, selectedId, selected?.route]);

  // --- Zoom / pan ---------------------------------------------------------
  const clampZoom = (z: number) => Math.min(3, Math.max(0.6, z));
  const zoomIn = () => setZoom((z) => clampZoom(z + 0.25));
  const zoomOut = () => setZoom((z) => clampZoom(z - 0.25));
  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const beginPan = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Only begin panning on the container itself, not on an interactive
    // child (buttons, hit-areas carry their own handlers).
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

  // --- Fullscreen ---------------------------------------------------------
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

  // ------------------------------------------------------------------------
  const routePathData =
    selected?.route && selected.route.length > 0
      ? `M ${selected.route.map(([x, y]) => `${x} ${y}`).join(' L ')} L ${selected.doorPoint[0]} ${selected.doorPoint[1]}`
      : '';

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative isolate overflow-hidden rounded-md border border-navy-900/15 bg-ground',
        isFullscreen && 'h-screen w-screen',
      )}
      style={{ minHeight: isFullscreen ? '100vh' : 480 }}
    >
      {/* Map canvas — pan via drag on the wrapper */}
      <div
        className={cn('relative h-full w-full select-none', dragging ? 'cursor-grabbing' : 'cursor-grab')}
        onPointerDown={beginPan}
        onPointerMove={movePan}
        onPointerUp={endPan}
        onPointerCancel={endPan}
        style={{
          padding: isFullscreen ? '24px' : '12px',
          background:
            'repeating-linear-gradient(45deg, #FAFAF8 0 24px, #F2F5F7 24px 25px)',
        }}
      >
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: '50% 50%',
            transition: dragging ? 'none' : 'transform 220ms ease',
          }}
        >
          <svg
            viewBox="0 0 1015 610"
            role="group"
            aria-label={t({ en: 'Interactive floor plan', ar: 'مخطط المكان التفاعلي' })}
            className="h-auto w-full"
          >
            <defs>
              <pattern id="stair-treads" width="12" height="12" patternUnits="userSpaceOnUse">
                <line x1="0" y1="2" x2="12" y2="2" stroke="#193D7055" strokeWidth="0.8" />
                <line x1="0" y1="6" x2="12" y2="6" stroke="#193D7055" strokeWidth="0.8" />
                <line x1="0" y1="10" x2="12" y2="10" stroke="#193D7055" strokeWidth="0.8" />
              </pattern>
            </defs>

            {/* 1. Perimeter wall (dark navy, drawn as thin stroke) */}
            <rect
              x="15"
              y="15"
              width="985"
              height="580"
              rx="2"
              fill="#FAFAF8"
              stroke="#193D70"
              strokeWidth="2"
            />

            {/* 2. Corridors — white "floor" shapes between rooms */}
            {CORRIDORS.map((c, i) => (
              <polygon
                key={`corridor-${i}`}
                points={c.points.map((p) => p.join(',')).join(' ')}
                fill="#FFFFFF"
              />
            ))}

            {/* 3. Rooms (fills + labels only; furniture is drawn next) */}
            {ROOMS.map((room) => {
              const isSelected = room.id === selectedId;
              const isHovered = room.id === hoveredId;
              return (
                <RoomRect
                  key={room.id}
                  room={room}
                  isSelected={isSelected}
                  isHovered={isHovered}
                  onHover={() => setHoveredId(room.id)}
                  onLeave={() => setHoveredId(null)}
                  onSelect={() => select(room)}
                  t={t}
                />
              );
            })}

            {/* 3b. Furniture — drawn over room fills so each room reads as
                 what it is (desks, toilets, sinks, meeting table, lab
                 benches, shelves, stairs, lift cabin). Pointer events are
                 off so the interactive overlay keeps working. */}
            <g pointerEvents="none">
              {ROOMS.map((room) =>
                room.furniture ? (
                  <FurnitureFor key={`fur-${room.id}`} room={room} isSelected={room.id === selectedId} />
                ) : null,
              )}
            </g>

            {/* 4. Reception marker (starting point of every route) */}
            <g pointerEvents="none">
              <circle cx={445} cy={517} r={5} fill="#05875D" />
              <circle cx={445} cy={517} r={9} fill="none" stroke="#05875D" strokeOpacity={0.4} strokeWidth={1.5} />
            </g>

            {/* 5. Route path — only when "Show route" is on */}
            {showingRoute && routePathData && (
              <g pointerEvents="none">
                <path
                  d={routePathData}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  ref={routePathRef}
                  d={routePathData}
                  fill="none"
                  stroke="#05875D"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="8 6"
                />
                {selected && (
                  <circle
                    cx={selected.doorPoint[0]}
                    cy={selected.doorPoint[1]}
                    r={5}
                    fill="#05875D"
                  />
                )}
              </g>
            )}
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
        <LegendDot color="#DDE4EC" borderColor="#193D70" label={{ en: 'Interactive', ar: 'قابلة للنقر' }} />
        <LegendDot color="#F1F1EC" borderColor="#193D7055" label={{ en: 'Private', ar: 'خاصة' }} />
        <LegendDot color="#05875D" borderColor="#05875D" label={{ en: 'Selected', ar: 'المحددة' }} />
        <span className="chapter-tag text-navy-900/60">
          · {t({ en: 'Start: Main Reception', ar: 'البداية: الاستقبال الرئيسي' })}
        </span>
      </div>

      {/* Room panel */}
      {selected ? (
        <RoomPanel
          room={selected}
          onClose={closePanel}
          onShowRoute={() => setShowingRoute((v) => !v)}
          routeShowing={showingRoute}
        />
      ) : null}
    </div>
  );
}

/* ── Sub-components ──────────────────────────────────────────────────── */

function RoomRect({
  room,
  isSelected,
  isHovered,
  onHover,
  onLeave,
  onSelect,
  t,
}: {
  room: Room;
  isSelected: boolean;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onSelect: () => void;
  t: (loc: { en: string; ar: string }) => string;
}) {
  const stopPan = (e: ReactMouseEvent | ReactPointerEvent) => e.stopPropagation();

  const fill = isSelected
    ? '#05875D'
    : !room.interactive
      ? '#F1F1EC'
      : isHovered
        ? '#C5D4E3'
        : '#DDE4EC';
  const stroke = isSelected ? '#05875D' : '#193D70';
  const strokeWidth = isSelected ? 2.5 : !room.interactive ? 0.8 : 1.4;
  const textFill = isSelected ? '#FFFFFF' : !room.interactive ? '#07182F80' : '#07182F';
  const fontSize = room.rect.w < 90 ? 9 : room.rect.w < 160 ? 10 : 11;

  return (
    <g
      data-no-pan
      onPointerDown={stopPan}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (room.interactive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onSelect();
        }
      }}
      role={room.interactive ? 'button' : undefined}
      tabIndex={room.interactive ? 0 : -1}
      aria-label={t(room.label)}
      aria-pressed={room.interactive ? isSelected : undefined}
      className={cn(
        'outline-none',
        room.interactive ? 'cursor-pointer' : 'cursor-default',
      )}
      style={{ transition: 'opacity 150ms ease' }}
    >
      <rect
        x={room.rect.x}
        y={room.rect.y}
        width={room.rect.w}
        height={room.rect.h}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        style={{ transition: 'fill 180ms ease' }}
      />
      {room.facility ? (
        <FacilityGlyph
          type={room.facility}
          x={room.rect.x + room.rect.w / 2 - 8}
          y={room.rect.y + 10}
          color={isSelected ? '#FFFFFF' : '#193D70'}
        />
      ) : null}
      <text
        x={room.rect.x + room.rect.w / 2}
        y={room.rect.y + room.rect.h / 2 + (room.facility ? 8 : 3)}
        textAnchor="middle"
        fontSize={fontSize}
        fontWeight={isSelected ? 700 : 500}
        fill={textFill}
        className="pointer-events-none select-none"
        style={{ fontFamily: '"IBM Plex Sans Arabic", "IBM Plex Sans", sans-serif' }}
      >
        {t(room.label)}
      </text>
      {/* Keyboard focus ring */}
      {room.interactive && (
        <rect
          x={room.rect.x - 1}
          y={room.rect.y - 1}
          width={room.rect.w + 2}
          height={room.rect.h + 2}
          fill="none"
          stroke="transparent"
          strokeWidth={2}
          className="focus-ring"
        />
      )}
    </g>
  );
}

function FacilityGlyph({
  type,
  x,
  y,
  color,
}: {
  type: FacilityIconId;
  x: number;
  y: number;
  color: string;
}) {
  const common = { fill: 'none', stroke: color, strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      {type === 'reception' && (
        <g {...common}>
          <path d={`M 1 11 L 15 11`} />
          <path d={`M 1 11 L 1 7 Q 1 5 3 5 L 13 5 Q 15 5 15 7 L 15 11`} />
          <circle cx={8} cy={8} r={1.2} fill={color} stroke="none" />
        </g>
      )}
      {type === 'restroom' && (
        <g {...common}>
          <circle cx={5} cy={4} r={1.6} />
          <path d={`M 3 14 L 3 9 Q 3 7 5 7 Q 7 7 7 9 L 7 14`} />
          <circle cx={11} cy={4} r={1.6} />
          <path d={`M 9 14 L 9 8 L 13 8 L 13 14 M 11 10 L 11 14`} />
        </g>
      )}
      {type === 'elevator' && (
        <g {...common}>
          <rect x={2} y={2} width={12} height={12} rx={1} />
          <path d={`M 5 7 L 7 4 L 9 7 Z`} fill={color} stroke="none" />
          <path d={`M 11 9 L 9 12 L 7 9 Z`} fill={color} stroke="none" />
        </g>
      )}
      {type === 'stairs' && (
        <g {...common}>
          <path d={`M 2 14 L 2 11 L 5 11 L 5 8 L 8 8 L 8 5 L 11 5 L 11 2 L 14 2`} />
        </g>
      )}
      {type === 'kitchen' && (
        <g {...common}>
          <path d={`M 3 6 L 11 6 L 11 11 Q 11 13 9 13 L 5 13 Q 3 13 3 11 Z`} />
          <path d={`M 11 7 Q 13 7 13 9 Q 13 11 11 11`} />
          <path d={`M 5 2 L 5 4 M 7 2 L 7 4 M 9 2 L 9 4`} />
        </g>
      )}
      {type === 'meeting' && (
        <g {...common}>
          <ellipse cx={8} cy={8} rx={5} ry={3} />
          <circle cx={3} cy={8} r={1.2} />
          <circle cx={13} cy={8} r={1.2} />
          <circle cx={6} cy={4} r={1.2} />
          <circle cx={10} cy={4} r={1.2} />
          <circle cx={6} cy={12} r={1.2} />
          <circle cx={10} cy={12} r={1.2} />
        </g>
      )}
    </g>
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

function RoomPanel({
  room,
  onClose,
  onShowRoute,
  routeShowing,
}: {
  room: Room;
  onClose: () => void;
  onShowRoute: () => void;
  routeShowing: boolean;
}) {
  const { t } = useLanguage();
  return (
    <aside
      data-no-pan
      role="dialog"
      aria-label={t(room.label)}
      className={cn(
        // Desktop: slide-in from end
        'absolute top-4 end-4 z-20 w-[320px] max-w-[calc(100%-32px)] rounded-md border border-navy-900/10 bg-ground p-5 shadow-sm',
        // Mobile: bottom sheet
        'max-md:bottom-0 max-md:end-0 max-md:start-0 max-md:top-auto max-md:mx-auto max-md:w-full max-md:max-w-none max-md:rounded-b-none max-md:rounded-t-xl',
      )}
      style={{ animation: 'floor-panel-in 220ms ease-out' }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="chapter-tag text-green">
            {t({ en: 'Department', ar: 'القسم' })}
          </p>
          <h4 className="mt-1 text-h2 text-navy-900">{t(room.label)}</h4>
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
      {room.body ? (
        <p className="mt-4 text-small text-navy-900/75">{t(room.body)}</p>
      ) : null}
      <div className="mt-6 flex gap-2">
        <button
          type="button"
          onClick={onShowRoute}
          className={cn(
            'inline-flex items-center gap-2 rounded-pill px-4 py-2 text-small font-semibold transition-colors',
            routeShowing
              ? 'bg-navy-900 text-ground hover:bg-navy-800'
              : 'bg-green text-ground hover:brightness-110',
          )}
        >
          <Navigation className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          {routeShowing
            ? t({ en: 'Hide route', ar: 'إخفاء المسار' })
            : t({ en: 'Show route', ar: 'اعرض المسار' })}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-pill border border-navy-900/15 px-4 py-2 text-small font-semibold text-navy-900 transition-colors hover:border-navy-900/40"
        >
          {t({ en: 'Close', ar: 'إغلاق' })}
        </button>
      </div>
    </aside>
  );
}

function LegendDot({
  color,
  borderColor,
  label,
}: {
  color: string;
  borderColor: string;
  label: { en: string; ar: string };
}) {
  const { t } = useLanguage();
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden="true"
        className="inline-block h-3 w-3 rounded-sm"
        style={{ backgroundColor: color, border: `1px solid ${borderColor}` }}
      />
      {t(label)}
    </span>
  );
}

/* ── Furniture rendering ───────────────────────────────────────────── */

const FURN_STROKE = '#193D70';
const FURN_STROKE_SELECTED = '#FFFFFF';
const FURN_FILL = '#FFFFFF';
const FURN_FILL_SELECTED = '#04704D';

function FurnitureFor({ room, isSelected }: { room: Room; isSelected: boolean }) {
  const stroke = isSelected ? FURN_STROKE_SELECTED : FURN_STROKE;
  const fill = isSelected ? FURN_FILL_SELECTED : FURN_FILL;
  const { x, y, w, h } = room.rect;
  const cx = x + w / 2;
  const cy = y + h / 2;

  switch (room.furniture) {
    case 'desk':
      return <Desk cx={cx} cy={cy} w={Math.min(68, w - 24)} h={Math.min(24, h / 3)} stroke={stroke} fill={fill} />;
    case 'desk-pair':
      return (
        <g>
          <Desk cx={x + w * 0.3} cy={cy} w={Math.min(70, (w - 32) / 2)} h={22} stroke={stroke} fill={fill} />
          <Desk cx={x + w * 0.7} cy={cy} w={Math.min(70, (w - 32) / 2)} h={22} stroke={stroke} fill={fill} chairAbove />
        </g>
      );
    case 'desk-cluster-6': {
      // 2 rows × 3 cols — matches the Ladies Office layout on the plan
      const cols = 3;
      const rows = 2;
      const gapX = 10;
      const gapY = 24;
      const deskW = Math.min(55, (w - (cols + 1) * 12) / cols);
      const deskH = 18;
      const totalW = cols * deskW + (cols - 1) * gapX;
      const totalH = rows * deskH + (rows - 1) * gapY;
      const sx = x + (w - totalW) / 2;
      const sy = y + (h - totalH) / 2 - 4;
      return (
        <g>
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((_, c) => (
              <Desk
                key={`${r}-${c}`}
                cx={sx + c * (deskW + gapX) + deskW / 2}
                cy={sy + r * (deskH + gapY) + deskH / 2}
                w={deskW}
                h={deskH}
                stroke={stroke}
                fill={fill}
              />
            )),
          )}
        </g>
      );
    }
    case 'exec-desk':
      return (
        <g>
          <Desk cx={cx} cy={y + h * 0.45} w={Math.min(96, w - 24)} h={30} stroke={stroke} fill={fill} />
          {/* Visitor chairs facing exec desk */}
          <circle cx={cx - 18} cy={y + h * 0.78} r={5} fill={fill} stroke={stroke} strokeWidth="0.9" />
          <circle cx={cx + 18} cy={y + h * 0.78} r={5} fill={fill} stroke={stroke} strokeWidth="0.9" />
        </g>
      );
    case 'meeting-table':
      return <MeetingTable x={x + 20} y={y + h * 0.3} w={w - 40} h={h * 0.4} stroke={stroke} fill={fill} />;
    case 'lab-benches':
      return (
        <g>
          <LabBench x={x + 20} y={y + 36} w={w - 40} h={28} stroke={stroke} fill={fill} />
          <LabBench x={x + 20} y={y + 100} w={w - 40} h={28} stroke={stroke} fill={fill} />
          <LabBench x={x + 20} y={y + 175} w={w - 40} h={28} stroke={stroke} fill={fill} />
          <LabBench x={x + 20} y={y + 245} w={w - 40} h={28} stroke={stroke} fill={fill} />
        </g>
      );
    case 'kitchen':
    case 'kitchen-sink':
      return (
        <KitchenBlock
          x={x + 8}
          y={y + 30}
          w={w - 16}
          h={32}
          withSink={room.furniture === 'kitchen-sink'}
          stroke={stroke}
          fill={fill}
        />
      );
    case 'toilet-2': {
      const cw = (w - 16) / 2;
      return (
        <g>
          <ToiletFixture x={x + 8 + cw / 2 - 12} y={y + 36} stroke={stroke} fill={fill} />
          <ToiletFixture x={x + 8 + cw + cw / 2 - 12} y={y + 36} stroke={stroke} fill={fill} />
          {/* Sink */}
          <rect x={x + 8} y={y + h - 26} width={w - 16} height={14} rx={2} fill={fill} stroke={stroke} strokeWidth="0.9" />
          <circle cx={x + w / 2} cy={y + h - 19} r={2.5} fill={stroke} />
        </g>
      );
    }
    case 'toilet-1':
      return (
        <g>
          <ToiletFixture x={x + w / 2 - 12} y={y + 30} stroke={stroke} fill={fill} />
          <rect x={x + 8} y={y + h - 26} width={w - 16} height={14} rx={2} fill={fill} stroke={stroke} strokeWidth="0.9" />
          <circle cx={x + w / 2} cy={y + h - 19} r={2.5} fill={stroke} />
        </g>
      );
    case 'reception-desk':
      return <ReceptionCounter x={x + 12} y={y + 18} w={w - 24} h={22} stroke={stroke} fill={fill} />;
    case 'shelves': {
      const shelfCount = 3;
      const padding = 8;
      const innerW = w - padding * 2;
      const innerH = h - padding * 2;
      const spacing = innerH / shelfCount;
      return (
        <g>
          {Array.from({ length: shelfCount + 1 }).map((_, i) => (
            <line
              key={i}
              x1={x + padding}
              x2={x + padding + innerW}
              y1={y + padding + i * spacing}
              y2={y + padding + i * spacing}
              stroke={stroke}
              strokeWidth="0.9"
              strokeOpacity={isSelected ? 0.9 : 0.5}
            />
          ))}
        </g>
      );
    }
    case 'stairs': {
      const steps = 5;
      const padding = 8;
      const innerH = h - padding * 2;
      const stepH = innerH / steps;
      return (
        <g>
          {Array.from({ length: steps }).map((_, i) => (
            <line
              key={i}
              x1={x + padding}
              x2={x + w - padding}
              y1={y + padding + i * stepH}
              y2={y + padding + i * stepH}
              stroke={stroke}
              strokeWidth="0.9"
              strokeOpacity={isSelected ? 0.9 : 0.5}
            />
          ))}
          <path
            d={`M ${x + w / 2} ${y + padding + 4} L ${x + w / 2 - 4} ${y + padding + 10} M ${x + w / 2} ${y + padding + 4} L ${x + w / 2 + 4} ${y + padding + 10}`}
            stroke={stroke}
            strokeWidth="1"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      );
    }
    case 'lift-cabin':
      return (
        <g>
          <rect x={x + 8} y={y + 10} width={w - 16} height={h - 20} fill={fill} stroke={stroke} strokeWidth="0.9" rx={1} />
          <line x1={x + 10} y1={y + 12} x2={x + w - 10} y2={y + h - 12} stroke={stroke} strokeWidth="0.7" />
          <line x1={x + w - 10} y1={y + 12} x2={x + 10} y2={y + h - 12} stroke={stroke} strokeWidth="0.7" />
        </g>
      );
    default:
      return null;
  }
}

/* ── Primitives ───────────────────────────────────────────────────── */

function Desk({
  cx, cy, w, h, stroke, fill, chairAbove,
}: { cx: number; cy: number; w: number; h: number; stroke: string; fill: string; chairAbove?: boolean }) {
  const chairY = chairAbove ? cy - h / 2 - 6 : cy + h / 2 + 6;
  return (
    <g>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} fill={fill} stroke={stroke} strokeWidth="0.9" rx={1} />
      <circle cx={cx} cy={chairY} r={4.5} fill={fill} stroke={stroke} strokeWidth="0.9" />
    </g>
  );
}

function MeetingTable({
  x, y, w, h, stroke, fill,
}: { x: number; y: number; w: number; h: number; stroke: string; fill: string }) {
  return (
    <g>
      <ellipse cx={x + w / 2} cy={y + h / 2} rx={w / 2} ry={h / 2} fill={fill} stroke={stroke} strokeWidth="1" />
      {[0.2, 0.5, 0.8].map((f, i) => (
        <circle key={`t-${i}`} cx={x + w * f} cy={y - 4} r={4} fill={fill} stroke={stroke} strokeWidth="0.9" />
      ))}
      {[0.2, 0.5, 0.8].map((f, i) => (
        <circle key={`b-${i}`} cx={x + w * f} cy={y + h + 4} r={4} fill={fill} stroke={stroke} strokeWidth="0.9" />
      ))}
    </g>
  );
}

function LabBench({
  x, y, w, h, stroke, fill,
}: { x: number; y: number; w: number; h: number; stroke: string; fill: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth="0.9" rx={1} />
      {Array.from({ length: 5 }).map((_, i) => (
        <circle
          key={i}
          cx={x + (w * (i + 1)) / 6}
          cy={y + h + 6}
          r={4}
          fill={fill}
          stroke={stroke}
          strokeWidth="0.9"
        />
      ))}
    </g>
  );
}

function KitchenBlock({
  x, y, w, h, withSink, stroke, fill,
}: { x: number; y: number; w: number; h: number; withSink?: boolean; stroke: string; fill: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth="0.9" rx={1} />
      {withSink ? (
        <>
          <rect x={x + 6} y={y + 4} width={22} height={h - 8} fill="none" stroke={stroke} strokeWidth="0.9" rx={2} />
          <circle cx={x + 17} cy={y + h / 2} r={2} fill={stroke} />
        </>
      ) : null}
      {/* Burners */}
      <circle cx={x + w - 20} cy={y + h / 2 - 5} r={2.5} fill="none" stroke={stroke} strokeWidth="0.8" />
      <circle cx={x + w - 20} cy={y + h / 2 + 5} r={2.5} fill="none" stroke={stroke} strokeWidth="0.8" />
      <circle cx={x + w - 10} cy={y + h / 2 - 5} r={2.5} fill="none" stroke={stroke} strokeWidth="0.8" />
      <circle cx={x + w - 10} cy={y + h / 2 + 5} r={2.5} fill="none" stroke={stroke} strokeWidth="0.8" />
    </g>
  );
}

function ToiletFixture({
  x, y, stroke, fill,
}: { x: number; y: number; stroke: string; fill: string }) {
  return (
    <g>
      <ellipse cx={x + 12} cy={y + 20} rx={10} ry={13} fill={fill} stroke={stroke} strokeWidth="0.9" />
      <rect x={x + 4} y={y + 2} width={16} height={7} fill={fill} stroke={stroke} strokeWidth="0.9" rx={1} />
    </g>
  );
}

function ReceptionCounter({
  x, y, w, h, stroke, fill,
}: { x: number; y: number; w: number; h: number; stroke: string; fill: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth="0.9" rx={2} />
      <line x1={x + 6} y1={y + h - 3} x2={x + w - 6} y2={y + h - 3} stroke={stroke} strokeWidth="0.7" />
    </g>
  );
}
