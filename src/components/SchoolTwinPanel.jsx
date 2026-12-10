import React, { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  Cpu,
  Drop,
  Pause,
  Play,
  SidebarSimple,
  Stack,
  Thermometer,
  Wind,
  X,
} from '@phosphor-icons/react';
import {
  HYGIENE_LIMIT_PPM,
  TIMELINE_DEFAULT,
  TIMELINE_END,
  TIMELINE_MARKS,
  TIMELINE_START,
  computeBuildingMetricsAtTime,
  formatMinutes,
  formatNumber,
  getCopy,
  getRoomCurvePoints,
  getTimelinePhase,
} from '../data/schoolContent';
import { useColorScheme } from '../lib/colorScheme';
import { useRouter } from '../router';
import { SchoolTwin3D } from './ui/SchoolTwin3D';
import { SlidingNumber } from './ui/SlidingNumber';

// Vertical architectural order: upper floor on top, ground floor below, whole building at bottom.
const VERTICAL_FLOORS = [2, 1, 'all'];

// Precompute 103 precision ticks (every 5 minutes from 07:30 to 16:00) with peak-CO2 awareness.
const TIMELINE_TICKS = Array.from(
  { length: Math.floor((TIMELINE_END - TIMELINE_START) / 5) + 1 },
  (_, index) => {
    const min = TIMELINE_START + index * 5;
    const snap = computeBuildingMetricsAtTime(min);
    const isHour = min % 60 === 0;
    const isHalf = min % 30 === 0;
    const isMilestone = TIMELINE_MARKS.some((m) => m.min === min);
    return {
      index,
      min,
      isHour,
      isHalf,
      isMilestone,
      hasCrit: snap.criticalCount > 0,
      hasWarn: snap.warnCount > 0,
    };
  }
);

function RoomCo2Sparkline({ room, currentMinute }) {
  const frames = useMemo(() => getRoomCurvePoints(room), [room]);
  const W = 236;
  const H = 64;
  const padX = 6;
  const padY = 8;
  const minVal = 400;
  const maxVal = 1900;

  const toX = (m) =>
    padX + ((m - TIMELINE_START) / (TIMELINE_END - TIMELINE_START)) * (W - padX * 2);
  const toY = (v) =>
    H -
    padY -
    ((Math.min(maxVal, Math.max(minVal, v)) - minVal) / (maxVal - minVal)) * (H - padY * 2);

  const limitY = toY(HYGIENE_LIMIT_PPM);
  const pathD = frames
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.min).toFixed(1)} ${toY(p.co2).toFixed(1)}`)
    .join(' ');
  const areaD = `${pathD} L ${toX(TIMELINE_END).toFixed(1)} ${(H - padY).toFixed(1)} L ${toX(
    TIMELINE_START
  ).toFixed(1)} ${(H - padY).toFixed(1)} Z`;

  const curX = toX(currentMinute);
  const curY = toY(room.co2);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-[64px] w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`co2-fill-${room.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`var(--status-${room.status.id})`} stopOpacity="0.24" />
          <stop offset="100%" stopColor={`var(--status-${room.status.id})`} stopOpacity="0" />
        </linearGradient>
      </defs>

      <line
        x1={padX}
        y1={limitY}
        x2={W - padX}
        y2={limitY}
        stroke="var(--status-crit)"
        strokeOpacity="0.45"
        strokeDasharray="3 3"
        strokeWidth="1"
      />
      <line
        x1={curX}
        y1={padY - 2}
        x2={curX}
        y2={H - padY}
        stroke="var(--hairline-strong)"
        strokeWidth="1"
      />

      <path d={areaD} fill={`url(#co2-fill-${room.id})`} />
      <path
        d={pathD}
        fill="none"
        stroke={`var(--status-${room.status.id})`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle
        cx={curX}
        cy={curY}
        r="4"
        fill="var(--surface)"
        stroke={`var(--status-${room.status.id})`}
        strokeWidth="2"
      />
    </svg>
  );
}

export function SchoolTwinPanel({ idPrefix = 'twin' }) {
  const { lang } = useRouter();
  const t = getCopy(lang).twin;
  const { scheme } = useColorScheme();
  const reduceMotion = useReducedMotion();

  const [minute, setMinute] = useState(TIMELINE_DEFAULT);
  const [isPlaying, setIsPlaying] = useState(() => !reduceMotion);
  const [activeFloor, setActiveFloor] = useState('all');
  const [roomsOpen, setRoomsOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  useEffect(() => {
    if (reduceMotion) setIsPlaying(false);
  }, [reduceMotion]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const id = window.setInterval(() => {
      setMinute((prev) => {
        const next = prev + 2;
        return next > TIMELINE_END ? TIMELINE_START : next;
      });
    }, 180);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  useEffect(() => {
    if (!selectedRoomId) return undefined;
    function onKey(e) {
      if (e.key === 'Escape') setSelectedRoomId(null);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedRoomId]);

  const metrics = useMemo(() => computeBuildingMetricsAtTime(minute), [minute]);
  const selectedRoom = selectedRoomId
    ? metrics.rooms.find((r) => r.id === selectedRoomId) || null
    : null;

  const visibleRooms = useMemo(
    () =>
      metrics.rooms
        .filter((r) => activeFloor === 'all' || r.floor === Number(activeFloor))
        .sort((a, b) => b.co2 - a.co2),
    [metrics.rooms, activeFloor]
  );

  const floorAlerts = useMemo(
    () => ({
      1: metrics.rooms.filter((r) => r.floor === 1 && r.co2 > HYGIENE_LIMIT_PPM).length,
      2: metrics.rooms.filter((r) => r.floor === 2 && r.co2 > HYGIENE_LIMIT_PPM).length,
    }),
    [metrics.rooms]
  );

  function handleFloor(floor) {
    setActiveFloor(floor);
    if (floor !== 'all' && selectedRoom && selectedRoom.floor !== Number(floor)) {
      setSelectedRoomId(null);
    }
  }

  function handleScrub(nextMinute) {
    setIsPlaying(false);
    setMinute(nextMinute);
  }

  function handleSelectRoom(roomId) {
    setSelectedRoomId(roomId);
  }

  const progressPct =
    ((minute - TIMELINE_START) / (TIMELINE_END - TIMELINE_START)) * 100;
  const phaseLabel = getTimelinePhase(minute, lang);
  const listLabelId = `${idPrefix}-rooms`;
  const sliderId = `${idPrefix}-timeline`;

  return (
    <div role="region" aria-label={t.regionLabel} className="showcase-tray">
      <div className="showcase-frame overflow-hidden">
        {/* Full-width uncluttered 3D stage */}
        <div className="relative h-[440px] w-full sm:h-[510px] lg:h-[560px]">
          <SchoolTwin3D
            rooms={metrics.rooms}
            activeFloor={activeFloor}
            selectedRoomId={selectedRoomId}
            onSelectRoom={handleSelectRoom}
            scheme={scheme}
            lang={lang}
            floorName={t.floorName}
            canvasLabel={t.canvasAria}
          />

          {/* Top-left floating bar: Expandable Rooms drawer button + compact status */}
          <div className="pointer-events-none absolute top-3 left-3 z-20 flex flex-wrap items-center gap-2 sm:top-4 sm:left-4">
            <button
              type="button"
              aria-expanded={roomsOpen}
              aria-controls={`${idPrefix}-drawer`}
              onClick={() => setRoomsOpen((prev) => !prev)}
              className={`pointer-events-auto inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-semibold shadow-sm backdrop-blur-md transition-colors ${
                roomsOpen
                  ? 'border-ink bg-action text-action-ink'
                  : 'border-hairline-strong bg-surface/92 text-ink hover:border-control'
              }`}
            >
              <SidebarSimple size={15} weight={roomsOpen ? 'fill' : 'regular'} aria-hidden="true" />
              <span>{lang === 'cs' ? 'Místnosti' : 'Rooms'}</span>
              <span
                className={`tabular rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                  roomsOpen
                    ? 'bg-white/20 text-action-ink'
                    : metrics.criticalCount > 0
                    ? 'bg-crit/15 text-crit'
                    : 'bg-muted text-ink-2'
                }`}
              >
                {metrics.criticalCount > 0 ? `${metrics.criticalCount}!` : visibleRooms.length}
              </span>
            </button>

            <div className="pointer-events-auto hidden items-center gap-2 rounded-full border border-hairline bg-surface/88 px-3 py-1.5 text-xs backdrop-blur-md md:inline-flex">
              <span className="font-semibold text-ink">
                {lang === 'cs' ? 'ZŠ Masarykova' : 'Masaryk Elementary'}
              </span>
              <span className="text-ink-3">/</span>
              <span className="tabular text-ink-2">
                {t.overLimit(metrics.criticalCount, metrics.rooms.length)}
              </span>
            </div>
          </div>

          {/* Sleek Vertical Floor Selector docked on the right side (elevator style) */}
          {!selectedRoom && (
            <div
              role="group"
              aria-label={t.floorAria}
              className="absolute top-1/2 right-3 z-20 flex -translate-y-1/2 flex-col items-stretch gap-1 rounded-[16px] border border-hairline-strong bg-surface/90 p-1.5 shadow-md backdrop-blur-xl sm:right-4"
            >
              {VERTICAL_FLOORS.map((floor) => {
                const isAll = floor === 'all';
                const active = activeFloor === floor;
                const hasCrit = !isAll && floorAlerts[floor] > 0;

                return (
                  <React.Fragment key={String(floor)}>
                    {isAll && <span aria-hidden="true" className="mx-1.5 my-0.5 h-px bg-hairline" />}
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleFloor(floor)}
                      className={`relative flex min-w-[3.4rem] flex-col items-center justify-center gap-0.5 rounded-[11px] px-2.5 py-2 text-[11px] font-semibold transition-all ${
                        active
                          ? 'bg-action text-action-ink shadow-xs'
                          : 'text-ink-2 hover:bg-muted hover:text-ink'
                      }`}
                    >
                      {isAll ? (
                        <>
                          <Stack size={14} weight={active ? 'fill' : 'regular'} aria-hidden="true" />
                          <span className="text-[10px] leading-none">{t.floors.all}</span>
                        </>
                      ) : (
                        <span className="flex items-center gap-1.5 leading-none">
                          <span>{t.floors[floor]}</span>
                          {hasCrit && (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full"
                              style={{
                                backgroundColor: active ? 'currentColor' : 'var(--status-crit)',
                              }}
                            />
                          )}
                        </span>
                      )}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          )}

          {/* Expandable Left Drawer (collapsed by default) */}
          {roomsOpen && (
            <div
              id={`${idPrefix}-drawer`}
              className="absolute top-15 bottom-3 left-3 z-30 flex w-[min(16.5rem,calc(100%-1.5rem))] flex-col overflow-hidden rounded-[14px] border border-hairline-strong bg-surface/94 shadow-xl backdrop-blur-xl sm:top-16 sm:bottom-4 sm:left-4"
            >
              <div className="flex items-center justify-between border-b border-hairline px-3.5 py-2.5">
                <p id={listLabelId} className="m-0 text-xs font-semibold text-ink">
                  {t.roomsHeading}
                </p>
                <button
                  type="button"
                  onClick={() => setRoomsOpen(false)}
                  aria-label={lang === 'cs' ? 'Zavřít seznam místností' : 'Close room list'}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-muted hover:text-ink"
                >
                  <X size={13} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <ul
                aria-labelledby={listLabelId}
                className="m-0 grid flex-1 list-none gap-0.5 overflow-y-auto p-2"
              >
                {visibleRooms.map((r) => {
                  const isSelected = r.id === selectedRoomId;
                  return (
                    <li key={r.id}>
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleSelectRoom(r.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-[9px] px-2.5 py-2 text-left text-[13px] transition-colors ${
                          isSelected
                            ? 'bg-muted font-semibold text-ink'
                            : 'text-ink-2 hover:bg-muted/70 hover:text-ink'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ backgroundColor: `var(--status-${r.status.id})` }}
                          />
                          <span className="truncate">{r.name[lang]}</span>
                        </span>
                        <span
                          className="tabular shrink-0 font-mono text-[12px] font-semibold"
                          style={{ color: `var(--status-${r.status.id})` }}
                        >
                          {formatNumber(r.co2, lang)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Closable Right Classroom Inspector (opens ONLY when a room is clicked) */}
          {selectedRoom && (
            <aside
              aria-label={selectedRoom.name[lang]}
              className="absolute top-3 right-3 bottom-3 z-30 flex w-[min(18.5rem,calc(100%-1.5rem))] flex-col justify-between overflow-y-auto rounded-[14px] border border-hairline-strong bg-surface/95 p-4 shadow-xl backdrop-blur-xl sm:top-4 sm:right-4 sm:bottom-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="m-0 truncate text-[15px] font-semibold text-ink">
                      {selectedRoom.name[lang]}
                    </p>
                    <p className="m-0 mt-0.5 text-xs text-ink-3">
                      {t.floorName[selectedRoom.floor]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedRoomId(null)}
                    aria-label={lang === 'cs' ? 'Zavřít detail třídy' : 'Close classroom inspector'}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-hairline bg-muted/60 text-ink-2 transition-colors hover:border-hairline-strong hover:text-ink"
                  >
                    <X size={13} weight="bold" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-1.5">
                    <SlidingNumber
                      tabular={false}
                      value={selectedRoom.co2}
                      grouping
                      className="text-[2.2rem] leading-none font-semibold tracking-[-0.025em] text-ink"
                    />
                    <span className="text-xs font-medium text-ink-3">ppm {t.co2}</span>
                  </div>

                  <span
                    role="status"
                    aria-label={`${t.statusAria}: ${t.status[selectedRoom.status.id]}`}
                    className="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      backgroundColor: `var(--status-${selectedRoom.status.id}-soft)`,
                      color: `var(--status-${selectedRoom.status.id})`,
                    }}
                  >
                    {t.status[selectedRoom.status.id]}
                  </span>
                </div>

                <div className="mt-3.5 rounded-[10px] border border-hairline bg-muted/60 p-2.5">
                  <div className="mb-1 flex items-center justify-between text-[10px] font-medium text-ink-3">
                    <span>{lang === 'cs' ? 'Průběh dne' : 'Daily trend'}</span>
                    <span className="tabular font-mono">
                      {lang === 'cs' ? 'Limit 1 500 ppm' : 'Limit 1,500 ppm'}
                    </span>
                  </div>
                  <RoomCo2Sparkline room={selectedRoom} currentMinute={minute} />
                </div>

                <dl className="m-0 mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-[9px] border border-hairline bg-muted/40 px-2.5 py-2">
                    <dt className="flex items-center gap-1 whitespace-nowrap text-[10px] text-ink-3">
                      <Thermometer size={11} aria-hidden="true" />
                      <span>{t.temp}</span>
                    </dt>
                    <dd className="tabular m-0 mt-1 text-xs font-semibold text-ink">
                      {selectedRoom.temp.toLocaleString(lang === 'cs' ? 'cs-CZ' : 'en-US', {
                        minimumFractionDigits: 1,
                      })}
                      °C
                    </dd>
                  </div>
                  <div className="rounded-[9px] border border-hairline bg-muted/40 px-2.5 py-2">
                    <dt className="flex items-center gap-1 whitespace-nowrap text-[10px] text-ink-3">
                      <Drop size={11} aria-hidden="true" />
                      <span>{t.humidity}</span>
                    </dt>
                    <dd className="tabular m-0 mt-1 text-xs font-semibold text-ink">
                      {selectedRoom.rh}%
                    </dd>
                  </div>
                  <div className="rounded-[9px] border border-hairline bg-muted/40 px-2.5 py-2">
                    <dt className="flex items-center gap-1 whitespace-nowrap text-[10px] text-ink-3">
                      <Wind size={11} aria-hidden="true" />
                      <span>PM2.5</span>
                    </dt>
                    <dd className="tabular m-0 mt-1 text-xs font-semibold text-ink">
                      {selectedRoom.pm25} µg
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-3 rounded-[9px] border border-hairline bg-muted/40 px-2.5 py-2">
                <div className="flex items-center justify-between gap-2 text-[11px] text-ink-2">
                  <span className="inline-flex items-center gap-1 font-medium">
                    <Cpu size={12} aria-hidden="true" />
                    <span>{selectedRoom.sensor}</span>
                  </span>
                  <span className="text-[10px] text-ink-3">{selectedRoom.protocol}</span>
                </div>
                <p className="m-0 mt-1 truncate font-mono text-[10px] text-ink-3">
                  {selectedRoom.entityId}
                </p>
              </div>
            </aside>
          )}
        </div>

        {/* Precision Tick-Mark Dial Timeline Bar */}
        <div className="border-t border-hairline bg-surface px-4 py-3.5 sm:px-5">
          <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap sm:gap-5">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-pressed={isPlaying}
              aria-label={
                isPlaying
                  ? lang === 'cs'
                    ? 'Pozastavit časovou osu'
                    : 'Pause timeline'
                  : lang === 'cs'
                  ? 'Spustit časovou osu'
                  : 'Play timeline'
              }
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-action text-action-ink transition-transform active:scale-95"
            >
              {isPlaying ? (
                <Pause size={15} weight="fill" aria-hidden="true" />
              ) : (
                <Play size={15} weight="fill" aria-hidden="true" className="translate-x-[1px]" />
              )}
            </button>

            <div className="min-w-[8.25rem] shrink-0 leading-tight">
              <div className="tabular font-mono text-base font-semibold text-ink">
                {formatMinutes(minute)}
              </div>
              <div className="truncate text-[11px] font-medium text-ink-3">{phaseLabel}</div>
            </div>

            {/* Tactile dense vertical tick-mark scrubber ruler */}
            <div className="min-w-0 flex-1 basis-full sm:basis-auto">
              <label htmlFor={sliderId} className="visually-hidden">
                {t.scenarioAria}
              </label>

              <div className="relative flex h-9 select-none items-end pb-1">
                {/* Native transparent range input for silky drag, touch, and keyboard accessibility */}
                <input
                  id={sliderId}
                  type="range"
                  min={TIMELINE_START}
                  max={TIMELINE_END}
                  step={1}
                  value={minute}
                  onChange={(e) => handleScrub(Number(e.target.value))}
                  className="absolute inset-0 z-20 m-0 h-full w-full cursor-ew-resize opacity-0"
                />

                {/* Vertical hairline tick marks */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none flex h-7 w-full items-end justify-between"
                >
                  {TIMELINE_TICKS.map((tick) => {
                    const dist = Math.abs(tick.min - minute);
                    const proximity = Math.max(0, 1 - dist / 28);
                    const baseH = tick.isMilestone || tick.isHour ? 18 : tick.isHalf ? 13 : 8;
                    const h = Math.round(baseH + proximity * 9);
                    const isPassed = tick.min <= minute;
                    const isActive = dist <= 3;

                    const bg = isActive
                      ? 'var(--ink)'
                      : tick.hasCrit && isPassed
                      ? 'var(--status-crit)'
                      : isPassed
                      ? 'var(--ink)'
                      : tick.hasCrit
                      ? 'color-mix(in srgb, var(--status-crit) 45%, var(--hairline-strong))'
                      : 'var(--hairline-strong)';

                    return (
                      <span
                        key={tick.min}
                        className={`rounded-full transition-[height,opacity] duration-100 ${
                          tick.index % 2 === 1 ? 'hidden sm:block' : 'block'
                        }`}
                        style={{
                          width: tick.isMilestone || tick.isHour || isActive ? '2px' : '1.25px',
                          height: `${h}px`,
                          backgroundColor: bg,
                          opacity: isActive ? 1 : isPassed ? 0.48 + proximity * 0.52 : 0.65,
                        }}
                      />
                    );
                  })}
                </div>

                {/* Crisp vertical needle playhead */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 z-10 h-8 w-[2.5px] -translate-x-1/2 rounded-full bg-ink shadow-xs"
                  style={{ left: `${progressPct}%` }}
                />
              </div>

              {/* Mathematically aligned ruler clock ticks */}
              <div className="relative mt-1.5 h-4">
                {[450, 540, 635, 720, 840, 960].map((m, idx, arr) => {
                  const pct = ((m - TIMELINE_START) / (TIMELINE_END - TIMELINE_START)) * 100;
                  const isNear = Math.abs(minute - m) <= 12;
                  const alignClass =
                    idx === 0
                      ? 'translate-x-0'
                      : idx === arr.length - 1
                      ? '-translate-x-full'
                      : '-translate-x-1/2';
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => handleScrub(m)}
                      style={{ left: `${pct}%` }}
                      className={`tabular absolute top-0 font-mono text-[10.5px] transition-colors ${alignClass} ${
                        isNear ? 'font-semibold text-ink' : 'text-ink-3 hover:text-ink'
                      }`}
                    >
                      {formatMinutes(m)}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline/70 pt-2 text-[11px] text-ink-3">
            <span>
              {lang === 'cs'
                ? 'Kliknutím na učebnu otevřete detail. Tažením model otočíte.'
                : 'Click any classroom to inspect it. Drag the model to rotate.'}
            </span>
            <span className="tabular font-mono">
              {lang === 'cs'
                ? `Průměr budovy ${formatNumber(metrics.avgCo2, lang)} ppm`
                : `Building avg ${formatNumber(metrics.avgCo2, lang)} ppm`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
