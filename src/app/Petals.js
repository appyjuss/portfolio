"use client";
import React, { useEffect, useState } from "react";

// Deterministic pseudo-random, rounded to fixed precision.
function seeded(i, salt) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}
const r = (n, d = 2) => Number(n.toFixed(d));

const PETAL_COUNT = 14;

const PETALS = Array.from({ length: PETAL_COUNT }, (_, i) => ({
  left: r(seeded(i, 1) * 100),
  duration: r(9 + seeded(i, 2) * 9), // 9s–18s
  delay: r(-seeded(i, 3) * 18), // negative → start mid-flight
  size: r(8 + seeded(i, 4) * 8), // 8px–16px
  opacity: r(0.3 + seeded(i, 5) * 0.35),
}));

export default function Petals() {
  // Decorative only — render after mount so SSR/client markup can't mismatch.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="petal-field" aria-hidden="true">
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
