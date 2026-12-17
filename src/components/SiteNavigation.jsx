import { CartCount } from '../commerce/store';
import { NavLink, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { FIXTURES } from '../data/seed';
import { NAV_GROUPS } from '../config/navGroups';

// Main links shown in the top bar. Everything else sits under "More".
const DESKTOP_NAV = [
  ['/', 'Home'],
  ['/live', 'Match Centre'],
  ['/leagues', 'Leagues'],
  ['/players', 'Players'],
  ['/news', 'News'],
  ['/shop', 'Shop'],
];

// Desktop "More" shows the grouped pages not already in the top bar.
const TOP = new Set(DESKTOP_NAV.map(([to]) => to));
const MORE_GROUPS = NAV_GROUPS.map((g) => ({ ...g, links: g.links.filter(([to]) => !TOP.has(to) && to !== '/register') })).filter((g) => g.links.length);
const MORE_NAV = MORE_GROUPS.flatMap((g) => g.links);

const MOBILE_NAV = [
  ['/', '⌂', 'Home'],
  ['/live', '●', 'Matches'],
  ['/leagues', '≡', 'Leagues'],
  ['/cart', '▣', 'Cart'],
  ['/more', '⋯', 'More'],
];

function navClass({ isActive }) {
  return isActive ? 'active' : undefined;
}

function MoreMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();
  const inMore = MORE_NAV.some(([to]) => pathname === to);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="nav-more" ref={ref}>
      <button type="button" className={`nav-more-btn${inMore ? ' active' : ''}`} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((v) => !v)}>
        More <span aria-hidden="true">▾</span>
      </button>
      <div className={`nav-more-panel${open ? ' open' : ''}`} role="menu" hidden={!open}>
        {MORE_GROUPS.map((g) => (
          <div key={g.title} className="nav-more-group" role="group" aria-label={g.title}>
            <span className="nav-more-title" aria-hidden="true">{g.title}</span>
            {g.links.map(([to, label]) => (
              <NavLink key={to} to={to} role="menuitem" className={navClass}>{label}</NavLink>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TopBar() {
  return (
    <header style={{ background: 'rgba(7,10,19,0.97)', borderBottom: '1px solid var(--line)', backdropFilter: 'blur(12px)', position: 'sticky', top: 'var(--ticker-h)', zIndex: 40 }}>
      <div className="topbar">
        <NavLink to="/" end className="row" style={{ gap: 10 }}>
          <img src="/brand/lp-mark.png" alt="Lowveld Padel" style={{ borderRadius: '50%' }} />
          <span className="wordmark">Lowveld Padel</span>
        </NavLink>
        <nav className="topnav" aria-label="Main navigation">
          {DESKTOP_NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={navClass}>{label}</NavLink>
          ))}
          <MoreMenu />
          <a href="/play/" className="nav-accent">🎮 Play</a>
          <NavLink to="/register" className={({ isActive }) => `nav-cta${isActive ? ' active' : ''}`}>Register</NavLink>
          <NavLink to="/cart" className={navClass} aria-label="Cart"><CartCount /></NavLink>
        </nav>
      </div>
      <style>{`
        .topnav{align-items:center;flex-wrap:nowrap;justify-content:flex-end}
        .topnav .nav-accent{color:var(--gold);font-weight:800}
        .topnav .nav-cta,.topnav .nav-cta.active,.topnav .nav-cta:hover{color:#111!important;background:var(--gold)!important;font-weight:800;border-radius:999px;padding:7px 13px}
        .nav-more{position:relative}
        .nav-more-btn{background:none;border:0;color:inherit;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;padding:8px 12px;border-radius:8px;color:var(--muted)}
        .nav-more-btn:hover,.nav-more-btn.active,.nav-more-btn[aria-expanded="true"]{color:var(--text);background:rgba(255,255,255,.05)}
        .nav-more-panel{position:absolute;right:0;top:calc(100% + 8px);min-width:440px;display:grid;grid-template-columns:1fr 1fr;gap:6px 10px;padding:8px;border:1px solid var(--line);border-radius:14px;background:#0d1322;box-shadow:0 18px 40px rgba(0,0,0,.45);transform-origin:top right;opacity:0;transform:scale(.97) translateY(-4px);transition:opacity .16s ease-out,transform .16s ease-out}
        .nav-more-panel.open{opacity:1;transform:none}
        .nav-more-group{display:grid;gap:1px;align-content:start}
        .nav-more-title{font-size:10px;letter-spacing:.14em;text-transform:uppercase;font-weight:800;color:var(--muted);padding:6px 11px 2px}
        .nav-more-panel a{display:block;padding:9px 11px;border-radius:9px;white-space:nowrap}
        .nav-more-panel a:hover,.nav-more-panel a.active{background:rgba(255,255,255,.06)}
        .nav-more-panel a.active::after,.topnav .nav-cta::after{display:none}
        @media (prefers-reduced-motion: reduce){.nav-more-panel{transition:none}}
      `}</style>
    </header>
  );
}

export function BottomNav() {
  const liveCount = FIXTURES.filter((fixture) => fixture.status === 'live').length;
  return (
    <>
      {liveCount > 0 && (
        <NavLink to="/live" className="sticky-live" aria-label="Live matches">
          <span className="live-dot" style={{ background: '#fff' }} />
          {liveCount} Live
        </NavLink>
      )}
      <nav className="bottomnav" aria-label="Primary navigation" style={{ gridTemplateColumns: `repeat(${MOBILE_NAV.length + 1}, minmax(0, 1fr))` }}>
        {MOBILE_NAV.slice(0, 3).map(([to, icon, label]) => (
          <NavLink key={to} to={to} end={to === '/'} className={navClass}>
            <span className="ico" aria-hidden="true">{icon}</span>
            {label}
          </NavLink>
        ))}
        <a href="/play/" style={{ color: 'var(--gold)' }}><span className="ico" aria-hidden="true">🎮</span>Play</a>
        {MOBILE_NAV.slice(3).map(([to, icon, label]) => (
          <NavLink key={to} to={to} end={to === '/'} className={navClass}>
            <span className="ico" aria-hidden="true">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
