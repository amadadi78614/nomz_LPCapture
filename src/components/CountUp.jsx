import { useEffect, useRef, useState } from 'react';

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Counts a number up from `from` to `value` once, when first shown.
export function CountUp({ value, from, duration = 700, format = (n) => n }) {
  const target = Number(value);
  const start = from ?? Math.round(target * 0.9);
  const [n, setN] = useState(Number.isFinite(target) && !reduced() ? start : target);
  const done = useRef(false);
  useEffect(() => {
    if (!Number.isFinite(target) || reduced() || done.current) { setN(target); return undefined; }
    done.current = true;
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - k, 3);
      setN(Math.round(start + (target - start) * eased));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  if (!Number.isFinite(target)) return value;
  return <span className="count-up">{format(n)}</span>;
}

// A progress bar that grows from empty to its value on first show.
export function GrowBar({ pct, color = 'var(--gold)' }) {
  const [on, setOn] = useState(reduced());
  useEffect(() => {
    const id = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const k = Math.min(1, Math.max(0, pct / 100));
  return (
    <div style={{ height: 4, background: 'var(--line)', borderRadius: 2, overflow: 'hidden' }}>
      <div style={{ height: '100%', width: '100%', background: color, borderRadius: 2, transformOrigin: 'left', transform: `scaleX(${on ? k : 0})`, transition: reduced() ? 'none' : 'transform .6s cubic-bezier(0.22,1,0.36,1)' }} />
    </div>
  );
}
