import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/flip-wall.css';

// 2026 titles, in the order they were won
const TITLES = [
  { key: "Men's league", league: "Men's Franchise League, Season 3", event: ["Men's League", 'Season 3'], title: 'Desert Falcons', date: '14 August 2026', line: 'First title. They beat Sonic Viboras in the Grand Final at Padel 24.', score: '14–8', scoreNote: 'Grand Final v Sonic Viboras', img: '/logos/desert-falcons.webp', to: '/leagues', cta: 'See the league', c1: '#c8792b', c2: '#2a1407' },
  { key: 'Legacy League', league: 'LP Legacy League, first season', event: ['Legacy League', 'First season'], title: 'LP Honey Badgers', date: '22 August 2026', line: 'Champions of the first Legacy League. Cheetahs second, Rhinos third.', img: '/legacy/lp-honey-badgers.jpeg', to: '/leagues?league=legacy', cta: 'Final table', c1: '#8fb021', c2: '#0e1606' },
  { key: 'Kruger Cup', league: 'The Kruger Cup', event: ['The Kruger', 'Cup'], title: 'Uwaiz Patel & M Ashraf Arabi', date: '10 October 2026', line: 'Won the Championship final against Yusuf Packery & Ahmed Mungalee.', img: '/kruger-cup/assets/lion-hero.webp', art: 'cover', to: '/kruger-cup-2026', cta: 'Kruger Cup recap', c1: '#e0a24a', c2: '#20140a' },
  { key: 'Ladies league', league: 'Ladies Franchise League, Season 2', event: ['Ladies League', 'Season 2'], title: 'Backhand Blossoms', date: '22 October 2026', line: 'First title, in a final against Lunar Lillies that went the distance.', score: '7–6', scoreNote: 'Final v Lunar Lillies', img: '/logos/backhand-blossoms.webp', to: '/leagues?league=ladies', cta: 'See the league', c1: '#d9488f', c2: '#2a0d22' },
  { key: 'Daisy Cup', league: 'The Daisy Cup, ladies pairs', event: ['The Daisy', 'Cup'], title: 'Jeanetta & Marli', date: '28 November 2026', line: 'Won the first Daisy Cup. Amani & Deeja took the Plate.', art: 'daisy', to: '/wrap-2026', cta: 'See the 2026 Wrap', c1: '#c9971c', c2: '#2b1530' },
  { key: '360 Super Cup', league: '360 Super Cup, Johannesburg', event: ['360 Super', 'Cup'], title: 'Third in South Africa', date: 'National event', line: '20 matches, 10 wins and 28 points against the best clubs in the country.', score: '28', scoreNote: 'points from 20 matches', art: 'third', to: '/360-super-cup', cta: 'Super Cup story', c1: '#2f7df6', c2: '#071535' },
];

export default function FlipWall() {
  const root = useRef(null), cv = useRef(null);
  const [at, setAt] = useState(0);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    const el = root.current, c = cv.current; if (!el || !c) return undefined;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let wall = null, dead = false, i = 0, started = false;
    const pin = el.firstElementChild;
    const read = () => {
      const run = el.offsetHeight - pin.offsetHeight, top = parseFloat(getComputedStyle(pin).top) || 0;
      const p = Math.min(1, Math.max(0, (top - el.getBoundingClientRect().top) / Math.max(1, run))) * (TITLES.length - 1), n = Math.round(p);
      if (n !== i) { i = n; setAt(n); wall && wall.set(n); }
    };
    // the bar above changes height, so sit exactly under it
    const bar = document.querySelector('.site-navigation, header, .topbar');
    const place = () => { const b = bar ? Math.max(0, Math.round(bar.getBoundingClientRect().bottom)) : 0; el.style.setProperty('--bar', `${Math.min(170, b)}px`); read(); };
    const start = () => {
      if (started) return; started = true;
      import('../lib/flipwall.js')
        .then(m => m.createFlipWall(c, TITLES, { tall: innerWidth < 760, reduced, onReady: () => { c.style.opacity = 1; } }))
        .then(w => { if (dead) w.dispose(); else { wall = w; wall.set(i); } })
        .catch(() => { if (!dead) setFlat(true); });
    };
    // load it while the visitor is still on the opening court, never at the same moment
    const t = setTimeout(start, 6000);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) start(); }, { rootMargin: '150% 0px' }); io.observe(el);
    addEventListener('scroll', read, { passive: true }); addEventListener('resize', place); place(); const t2 = setTimeout(place, 1200);
    return () => { dead = true; clearTimeout(t); clearTimeout(t2); io.disconnect(); removeEventListener('scroll', read); removeEventListener('resize', place); wall && wall.dispose(); };
  }, []);

  const go = n => { const el = root.current, pin = el.firstElementChild, top = parseFloat(getComputedStyle(pin).top) || 0; scrollTo({ top: scrollY + el.getBoundingClientRect().top - top + ((el.offsetHeight - pin.offsetHeight) * n) / (TITLES.length - 1) + 1, behavior: 'instant' }); };

  return <section ref={root} className={`hx-flip${flat ? ' flat' : ''}`} aria-labelledby="hx-champs-title" style={{ '--c1': TITLES[at].c1, '--c2': TITLES[at].c2 }}>
    <div className="hx-flip-pin">
      <div className="hx-flip-head">
        <h2 id="hx-champs-title">Five titles. One national podium.</h2><Link to="/wrap-2026" className="hx-link">See the full 2026 Wrap →</Link>
        <div className="hx-flip-names">{TITLES.map((t, i) => <h3 key={t.key} data-on={flat || at === i} style={{ '--fit': `${Math.min(15, 88 / (t.title.length * .465)).toFixed(1)}vw` }}><span>{t.title}</span></h3>)}</div>
      </div>
      <canvas ref={cv} className="hx-flip-wall" aria-hidden="true" />
      <div className="hx-flip-text">
        {TITLES.map((t, i) => <div key={t.key} className="hx-flip-item" data-on={flat || at === i}>
          {flat && <b>{t.title}, {t.league}</b>}<p><small>{t.date}</small>{t.line}</p><Link to={t.to} className="hx-link">{t.cta} →</Link>
        </div>)}
      </div>
      <nav className="hx-flip-tabs" aria-label="2026 titles">{TITLES.map((t, i) => <button key={t.key} type="button" onClick={() => go(i)} aria-current={at === i ? 'step' : undefined}>{t.key}</button>)}</nav>
    </div>
  </section>;
}
