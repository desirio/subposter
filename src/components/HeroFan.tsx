/**
 * Hero background: lines fan out from the demo window to the platforms an article is
 * posted to. Every few seconds a glow travels along a line and the platform at its end
 * lights up.
 *
 * - `HeroFan` (1024px and up): a 1440×900 drawing centred behind the whole hero, with
 *   the marks around the headline.
 * - `HeroFanCompact` (below 1024px): a short strip between the buttons and the demo,
 *   with the lines rising from the window's top edge.
 */

type Mark = 'X' | 'in' | '@';
type Line = { x: number; y: number; mark?: Mark; delay: number; duration: number };
type Point = { x: number; y: number };

const WIDE_ORIGIN = { x: 720, y: 660 };
const WIDE_LINES: Line[] = [
  { x: 262, y: 214, mark: 'X', delay: 0.4, duration: 7 },
  { x: 1180, y: 176, mark: 'in', delay: 2.6, duration: 7.5 },
  { x: 1206, y: 480, mark: '@', delay: 4.6, duration: 6.5 },
  { x: 300, y: 520, delay: 1.6, duration: 8 },
  { x: 340, y: 40, delay: 3.6, duration: 8.5 },
  { x: 1090, y: 30, delay: 5.4, duration: 8 },
  { x: 1240, y: 330, delay: 6.4, duration: 9 },
  { x: 236, y: 380, delay: 7.2, duration: 9 },
];

const COMPACT_ORIGIN = { x: 200, y: 136 };
const COMPACT_LINES: Line[] = [
  { x: 64, y: 44, mark: 'X', delay: 0.4, duration: 6 },
  { x: 200, y: 24, mark: 'in', delay: 2.4, duration: 6.5 },
  { x: 336, y: 44, mark: '@', delay: 4.2, duration: 6 },
  { x: 14, y: 104, delay: 1.4, duration: 7 },
  { x: 386, y: 104, delay: 3.4, duration: 7.5 },
  { x: 130, y: 8, delay: 5.2, duration: 8 },
  { x: 272, y: 8, delay: 6.2, duration: 8 },
];

function curve(o: Point, { x, y }: Point, lift: number, bend: number) {
  const c1 = `${o.x} ${o.y - lift}`;
  const c2 = `${Math.round(x * 0.62 + o.x * 0.38)} ${y + bend}`;
  return `M${o.x} ${o.y} C${c1} ${c2} ${x} ${y}`;
}

const vars = (d: number, t?: number) =>
  ({ '--d': `${d}s`, ...(t ? { '--t': `${t}s` } : {}) }) as React.CSSProperties;

function Lines({ lines, origin, lift, bend }: { lines: Line[]; origin: Point; lift: number; bend: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <g key={i} style={vars(l.delay, l.duration)}>
          <path d={curve(origin, l, lift, bend)} pathLength={1} className="landing-fan-line" style={vars(0.3 + i * 0.08)} />
          <path d={curve(origin, l, lift, bend)} pathLength={1} className="landing-fan-pulse" />
          {!l.mark && <circle cx={l.x} cy={l.y} r="2.5" className="landing-fan-dot" />}
        </g>
      ))}
    </>
  );
}

function Marks({ lines, r }: { lines: Line[]; r: number }) {
  return (
    <>
      {lines
        .filter((l) => l.mark)
        .map((l) => (
          <g key={l.mark} className="landing-fan-mark" transform={`translate(${l.x} ${l.y})`} style={vars(l.delay, l.duration)}>
            <circle r={r} />
            <text textAnchor="middle" dominantBaseline="central">
              {l.mark}
            </text>
          </g>
        ))}
    </>
  );
}

export default function HeroFan() {
  return (
    <svg aria-hidden="true" className="landing-fan" width="1440" height="900" viewBox="0 0 1440 900" fill="none">
      <defs>
        {/* Fade the lines where they pass behind the headline and buttons */}
        <radialGradient
          id="fan-fade"
          cx="720"
          cy="380"
          r="560"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(720 380) scale(1 0.62) translate(-720 -380)"
        >
          <stop offset="0" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.25" />
          <stop offset="0.85" stopColor="#fff" stopOpacity="1" />
        </radialGradient>
        <mask id="fan-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="900">
          <rect width="1440" height="900" fill="url(#fan-fade)" />
        </mask>
      </defs>
      <g mask="url(#fan-mask)">
        <Lines lines={WIDE_LINES} origin={WIDE_ORIGIN} lift={150} bend={70} />
      </g>
      <Marks lines={WIDE_LINES} r={21} />
    </svg>
  );
}

export function HeroFanCompact() {
  return (
    <svg
      aria-hidden="true"
      className="landing-fan-compact"
      viewBox="0 0 400 136"
      preserveAspectRatio="xMidYMax meet"
      fill="none"
    >
      <Lines lines={COMPACT_LINES} origin={COMPACT_ORIGIN} lift={40} bend={36} />
      <Marks lines={COMPACT_LINES} r={17} />
    </svg>
  );
}
