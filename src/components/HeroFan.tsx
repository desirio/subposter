/**
 * Hero background: lines fan out from behind the demo window to the platforms an
 * article is posted to. Every few seconds a glow travels along a line and the
 * platform at its end lights up. Drawn in a fixed 1440×900 box centred on the hero,
 * so the marks stay inside the visible area from 1024px up; hidden on smaller screens.
 */

const ORIGIN = { x: 720, y: 660 };

type Line = { x: number; y: number; mark?: 'X' | 'in' | '@'; label?: string; delay: number; duration: number };

const LINES: Line[] = [
  { x: 262, y: 214, mark: 'X', label: 'X', delay: 0.4, duration: 7 },
  { x: 1180, y: 176, mark: 'in', label: 'LinkedIn', delay: 2.6, duration: 7.5 },
  { x: 1206, y: 480, mark: '@', label: 'Threads', delay: 4.6, duration: 6.5 },
  { x: 300, y: 520, delay: 1.6, duration: 8 },
  { x: 340, y: 40, delay: 3.6, duration: 8.5 },
  { x: 1090, y: 30, delay: 5.4, duration: 8 },
  { x: 1240, y: 330, delay: 6.4, duration: 9 },
  { x: 236, y: 380, delay: 7.2, duration: 9 },
];

function path({ x, y }: { x: number; y: number }) {
  const c1 = `${ORIGIN.x} ${ORIGIN.y - 150}`;
  const c2 = `${Math.round(x * 0.62 + ORIGIN.x * 0.38)} ${y + 70}`;
  return `M${ORIGIN.x} ${ORIGIN.y} C${c1} ${c2} ${x} ${y}`;
}

export default function HeroFan() {
  return (
    <svg
      aria-hidden="true"
      className="landing-fan"
      width="1440"
      height="900"
      viewBox="0 0 1440 900"
      fill="none"
    >
      <defs>
        {/* Fade the lines where they pass behind the headline and buttons */}
        <radialGradient id="fan-fade" cx="720" cy="380" r="560" gradientUnits="userSpaceOnUse" gradientTransform="translate(720 380) scale(1 0.62) translate(-720 -380)">
          <stop offset="0" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.25" />
          <stop offset="0.85" stopColor="#fff" stopOpacity="1" />
        </radialGradient>
        <mask id="fan-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="900">
          <rect width="1440" height="900" fill="url(#fan-fade)" />
        </mask>
      </defs>

      <g mask="url(#fan-mask)">
        {LINES.map((l, i) => (
          <g key={i} style={{ '--d': `${l.delay}s`, '--t': `${l.duration}s` } as React.CSSProperties}>
            <path d={path(l)} pathLength={1} className="landing-fan-line" style={{ '--d': `${0.3 + i * 0.08}s` } as React.CSSProperties} />
            <path d={path(l)} pathLength={1} className="landing-fan-pulse" />
            {!l.mark && <circle cx={l.x} cy={l.y} r="2.5" className="landing-fan-dot" />}
          </g>
        ))}
      </g>

      {LINES.filter((l) => l.mark).map((l) => (
        <g
          key={l.label}
          className="landing-fan-mark"
          transform={`translate(${l.x} ${l.y})`}
          style={{ '--d': `${l.delay}s`, '--t': `${l.duration}s` } as React.CSSProperties}
        >
          <circle r="21" />
          <text textAnchor="middle" dominantBaseline="central">
            {l.mark}
          </text>
        </g>
      ))}
    </svg>
  );
}
