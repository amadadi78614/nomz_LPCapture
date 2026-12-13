import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

// Sitewide "night court" layer: smooth scroll, padel-ball cursor, court backdrop,
// route wipe, headline reveal, scroll reveals and card tilt. The home page ('/')
// runs its own version of these, so most of this stays off there.

const REVEAL = '#main .card, #main .tbl, #main table, #main .kpi, #main .news-card, #main .grid > *, #main [class*="-card"]:not([class*="-card-"])';
const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches;

export default function SiteVibe() {
  const { pathname, search } = useLocation();
  const home = pathname === '/';
  const lenisRef = useRef(null);
  const wipeRef = useRef(null);
  const courtRef = useRef(null);
  const reduced = mq('(prefers-reduced-motion: reduce)');
  const fine = mq('(pointer: fine)') && mq('(min-width: 900px)');

  // body class, once
  useEffect(() => { document.body.classList.add('lpv'); }, []);
  useEffect(() => { document.body.classList.toggle('lpv-home', home); }, [home]);

  // smooth scroll (skipped on home, which has its own)
  useEffect(() => {
    if (home || reduced) return undefined;
    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); lenisRef.current = null; };
  }, [home, reduced]);

  // padel-ball cursor
  useEffect(() => {
    if (home || !fine || reduced) return undefined;
    const c = document.createElement('div');
    c.className = 'lpv-cursor'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c); document.body.classList.add('lpv-has-cursor');
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0;
    const move = (e) => {
      tx = e.clientX; ty = e.clientY;
      c.classList.toggle('hot', !!e.target.closest?.('a,button,[role="button"],input,select,label,.card'));
    };
    const loop = () => { x += (tx - x) * 0.25; y += (ty - y) * 0.25; c.style.transform = `translate3d(${x}px,${y}px,0)`; raf = requestAnimationFrame(loop); };
    addEventListener('pointermove', move, { passive: true }); loop();
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); c.remove(); document.body.classList.remove('lpv-has-cursor'); };
  }, [home, fine, reduced]);

  // card tilt + sheen (desktop)
  useEffect(() => {
    if (!fine || reduced) return undefined;
    let cur = null;
    const reset = (el) => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); el.classList.remove('lpv-tilt'); };
    const move = (e) => {
      const el = e.target.closest?.('#main .card, #main .news-card');
      if (cur && cur !== el) { reset(cur); cur = null; }
      if (!el || el.offsetHeight > 380 || el.querySelector('table,input,textarea,select')) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.classList.add('lpv-tilt');
      el.style.setProperty('--rx', `${(0.5 - py) * 6}deg`);
      el.style.setProperty('--ry', `${(px - 0.5) * 8}deg`);
      el.style.setProperty('--mx', `${px * 100}%`);
      el.style.setProperty('--my', `${py * 100}%`);
      cur = el;
    };
    const out = () => { if (cur) { reset(cur); cur = null; } };
    addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', out);
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', out); };
  }, [fine, reduced]);

  // every route change: back to top, wipe, court redraw, headline + reveals
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    if (home) return undefined;
    const w = wipeRef.current, ct = courtRef.current;
    if (w && !reduced) { w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); }
    if (ct && !reduced) { ct.classList.remove('draw'); void ct.getBoundingClientRect(); ct.classList.add('draw'); }

    const root = document.getElementById('main');
    if (!root) return undefined;

    const io = reduced ? null : new IntersectionObserver((entries) => {
      let i = 0;
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.style.setProperty('--d', `${Math.min(i++, 8) * 60}ms`);
        el.classList.add('lpv-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });

    const scan = () => {
      const h1 = root.querySelector('h1');
      if (h1 && !h1.dataset.lpv) {
        h1.dataset.lpv = '1';
        h1.classList.add('lpv-h1');
        const txt = (h1.textContent || '').trim();
        // outline echo only for plain, single-line titles
        requestAnimationFrame(() => {
          const fs = parseFloat(getComputedStyle(h1).fontSize) || 50;
          if (txt && !h1.children.length && h1.offsetHeight < fs * 1.25) h1.setAttribute('data-echo', txt);
        });
      }
      root.querySelectorAll(REVEAL).forEach((el) => {
        if (el.dataset.lpvR) return;
        el.dataset.lpvR = '1';
        if (!io || el.parentElement?.closest(REVEAL)) return; // only outermost animates
        el.classList.add('lpv-rv');
        io.observe(el);
      });
      root.querySelectorAll('tbody').forEach((tb) => {
        if (tb.dataset.lpvRows || reduced) return; tb.dataset.lpvRows = '1';
        [...tb.rows].slice(0, 24).forEach((tr, i) => { tr.style.setProperty('--d', `${i * 35}ms`); tr.classList.add('lpv-row'); });
      });
    };
    let t = 0;
    const mo = new MutationObserver(() => { clearTimeout(t); t = setTimeout(scan, 40); });
    scan();
    mo.observe(root, { childList: true, subtree: true });
    // safety: never leave content hidden
    const safety = setTimeout(() => root.querySelectorAll('.lpv-rv:not(.lpv-in)').forEach((el) => {
      const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('lpv-in');
    }), 1600);
    return () => { mo.disconnect(); io?.disconnect(); clearTimeout(t); clearTimeout(safety); };
  }, [pathname, search, home, reduced]);

  if (home) return null;
  return (
    <>
      <div className="lpv-stage" aria-hidden="true">
        <i className="lpv-flood lpv-f1" /><i className="lpv-flood lpv-f2" />
        <svg ref={courtRef} className="lpv-court draw" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid meet">
          <rect x="2" y="2" width="396" height="196" rx="2" pathLength="1" />
          <line x1="200" y1="2" x2="200" y2="198" pathLength="1" />
          <line x1="62" y1="2" x2="62" y2="198" pathLength="1" />
          <line x1="338" y1="2" x2="338" y2="198" pathLength="1" />
          <line x1="62" y1="100" x2="338" y2="100" pathLength="1" />
        </svg>
      </div>
      <div ref={wipeRef} className="lpv-wipe" aria-hidden="true"><span /></div>
    </>
  );
}
