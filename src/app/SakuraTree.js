import React from "react";

// Fixed blossom anchor points distributed along the branch + sub-branches.
// Each gets sized/opacity-scaled by a week of real contribution activity.
const POSITIONS = [
  { x: 394, y: 8, rot: 20 },
  { x: 340, y: 40, rot: 0 },
  { x: 366, y: 70, rot: -30 },
  { x: 300, y: 60, rot: 10 },
  { x: 330, y: 96, rot: -10 },
  { x: 372, y: 128, rot: 60 },
  { x: 272, y: 116, rot: -15 },
  { x: 244, y: 170, rot: 0 },
  { x: 255, y: 150, rot: 25 },
  { x: 214, y: 226, rot: 40 },
  { x: 165, y: 225, rot: -30 },
  { x: 150, y: 196, rot: -25 },
  { x: 180, y: 250, rot: 50 },
  { x: 122, y: 270, rot: 15 },
  { x: 60, y: 238, rot: -40 },
  { x: 100, y: 300, rot: 20 },
  { x: 85, y: 332, rot: -15 },
  { x: 72, y: 372, rot: 30 },
];

// Pleasant deterministic fallback so the tree looks good before/without data.
const DEFAULT_WEEKS = [5, 2, 8, 3, 6, 1, 9, 4, 7, 2, 5, 8, 3, 6, 4, 1, 7, 5];

function Blossom({ x, y, s, rot, o }) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} opacity={o}>
      {petals.map((a) => (
        <ellipse
          key={a}
          cx="0"
          cy="-7"
          rx="4.6"
          ry="7.4"
          fill="var(--sakura)"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="2.8" fill="var(--sakura-bold)" />
    </g>
  );
}

export default function SakuraTree({ weeks }) {
  // Use the most recent weeks (one per blossom), or a pleasant fallback bloom.
  const source = weeks && weeks.length ? weeks.slice(-POSITIONS.length) : DEFAULT_WEEKS;
  const max = Math.max(1, ...source);

  return (
    <svg
      viewBox="0 0 400 400"
      className="w-full h-full"
      preserveAspectRatio="xMaxYMin meet"
      aria-hidden="true"
    >
      <g stroke="#4a2e3a" strokeWidth="5.5" fill="none" strokeLinecap="round">
        <path d="M398 4 C 358 54, 300 64, 272 116 C 250 156, 258 202, 214 226 C 178 246, 150 232, 122 270 C 98 302, 104 342, 72 372" />
        <path d="M272 116 C 306 120, 336 108, 366 128" strokeWidth="4" />
        <path d="M214 226 C 190 214, 168 222, 150 198" strokeWidth="3.5" />
        <path d="M122 270 C 110 244, 86 232, 60 240" strokeWidth="3.5" />
        <path d="M300 60 C 322 78, 348 78, 372 70" strokeWidth="3.5" />
      </g>

      {POSITIONS.map((p, i) => {
        const count = source[i] ?? 0;
        const ratio = count / max; // 0..1 relative to the user's busiest week
        const s = 0.32 + ratio * 1.05; // bud (~0.32) → full blossom (~1.37)
        const o = count === 0 ? 0.32 : 0.6 + ratio * 0.4;
        return (
          <Blossom key={i} x={p.x} y={p.y} s={s} rot={p.rot} o={o} />
        );
      })}
    </svg>
  );
}
