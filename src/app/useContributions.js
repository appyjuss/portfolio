"use client";
import { useEffect, useState } from "react";

const GH_USER = "appyjuss";

// Fetches the last year of GitHub contributions once, returns weekly totals
// and the year total. Both null until loaded (and on failure).
export default function useContributions() {
  const [data, setData] = useState({ weeks: null, total: null });

  useEffect(() => {
    let active = true;
    fetch(`https://github-contributions-api.jogruber.de/v4/${GH_USER}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (!active) return;
        const counts = (d?.contributions || []).map((c) => c.count);
        if (!counts.length) return;
        const weeks = [];
        for (let i = counts.length; i > 0; i -= 7) {
          weeks.unshift(
            counts.slice(Math.max(0, i - 7), i).reduce((a, b) => a + b, 0)
          );
        }
        setData({ weeks, total: counts.reduce((a, b) => a + b, 0) });
      })
      .catch(() => {}); // leave nulls → callers fall back gracefully
    return () => {
      active = false;
    };
  }, []);

  return data;
}
