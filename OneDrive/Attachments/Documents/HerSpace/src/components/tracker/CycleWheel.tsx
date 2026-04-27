import type { DayInfo, Phase } from '../../lib/cycleCalc';

interface Props {
  cycleDays: DayInfo[];
  currentDay: number;
  cycleLength: number;
  phases: Phase[];
}

const TYPE_COLORS: Record<DayInfo['type'], string> = {
  menstrual:  '#EC4899',
  follicular: '#A78BFA',
  fertile:    '#F97316',
  ovulation:  '#EF4444',
  luteal:     '#F59E0B',
};

function polarToXY(angleDeg: number, r: number, cx: number, cy: number) {
  const rad = (angleDeg - 90) * (Math.PI / 180);
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(
  startDay: number,
  endDay: number,
  total: number,
  outerR: number,
  innerR: number,
  cx: number,
  cy: number
): string {
  const startAngle = ((startDay - 1) / total) * 360;
  const endAngle   = (endDay / total) * 360;
  const large      = endAngle - startAngle > 180 ? 1 : 0;

  const o1 = polarToXY(startAngle, outerR, cx, cy);
  const o2 = polarToXY(endAngle,   outerR, cx, cy);
  const i1 = polarToXY(startAngle, innerR, cx, cy);
  const i2 = polarToXY(endAngle,   innerR, cx, cy);

  return [
    `M ${o1.x} ${o1.y}`,
    `A ${outerR} ${outerR} 0 ${large} 1 ${o2.x} ${o2.y}`,
    `L ${i2.x} ${i2.y}`,
    `A ${innerR} ${innerR} 0 ${large} 0 ${i1.x} ${i1.y}`,
    'Z',
  ].join(' ');
}

const LEGEND = [
  { color: '#EC4899', label: 'Period' },
  { color: '#F97316', label: 'Fertile' },
  { color: '#EF4444', label: 'Ovulation' },
  { color: '#F59E0B', label: 'Luteal' },
  { color: '#A78BFA', label: 'Follicular' },
];

export default function CycleWheel({ cycleDays, currentDay, cycleLength, phases }: Props) {
  const cx = 150, cy = 155;
  const outerR = 125, innerR = 72;

  // Group consecutive days of same type into arcs for cleaner rendering
  const arcs: { startDay: number; endDay: number; type: DayInfo['type'] }[] = [];
  for (const phase of phases) {
    const days = cycleDays.filter(d => d.day >= phase.startDay && d.day <= phase.endDay);
    if (days.length > 0) {
      arcs.push({ startDay: days[0].day, endDay: days[days.length - 1].day, type: days[0].type });
    }
  }

  // Today marker position
  const todayAngle  = ((currentDay - 0.5) / cycleLength) * 360;
  const todayOuter  = polarToXY(todayAngle, outerR + 14, cx, cy);
  const todayInner  = polarToXY(todayAngle, innerR - 8, cx, cy);

  return (
    <svg viewBox="0 0 300 315" className="w-full max-w-xs mx-auto" aria-label="Cycle wheel visualisation">
      {/* Phase arcs */}
      {arcs.map(arc => (
        <path
          key={`${arc.startDay}-${arc.endDay}`}
          d={arcPath(arc.startDay, arc.endDay + 0.9, cycleLength, outerR, innerR, cx, cy)}
          fill={TYPE_COLORS[arc.type]}
          opacity={0.85}
          stroke="white"
          strokeWidth="1"
        />
      ))}

      {/* Today indicator line from inner to outer */}
      <line
        x1={todayInner.x} y1={todayInner.y}
        x2={todayOuter.x} y2={todayOuter.y}
        stroke="#1E1B4B" strokeWidth="2" strokeLinecap="round"
      />
      <circle cx={todayOuter.x} cy={todayOuter.y} r={9} fill="#1E1B4B" />
      <text x={todayOuter.x} y={todayOuter.y + 4} textAnchor="middle" fontSize="8" fill="white" fontWeight="800">T</text>

      {/* Center circle */}
      <circle cx={cx} cy={cy} r={innerR - 2} fill="white" />

      {/* Center text */}
      <text x={cx} y={cy - 16} textAnchor="middle" fontSize="11" fill="#7C3AED" fontWeight="600" letterSpacing="1">
        DAY
      </text>
      <text x={cx} y={cy + 18} textAnchor="middle" fontSize="36" fill="#1E1B4B" fontWeight="900">
        {currentDay}
      </text>
      <text x={cx} y={cy + 34} textAnchor="middle" fontSize="10" fill="#9CA3AF">
        of {cycleLength}
      </text>

      {/* Legend */}
      {LEGEND.map((item, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <g key={item.label} transform={`translate(${18 + col * 90}, ${292 + row * 16})`}>
            <rect width="10" height="10" rx="2" fill={item.color} />
            <text x="14" y="9" fontSize="9" fill="#4B5563">{item.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
