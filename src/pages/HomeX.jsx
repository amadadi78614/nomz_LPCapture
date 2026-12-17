import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import '../styles/home-x.css';

gsap.registerPlugin(ScrollTrigger);

const LOGOS = ['desert-falcons', 'sonic-viboras', 'sahara-lions', 'phoenix-flames', 'rulo-apaches', 'samurai-kicksmashers', 'globo-boomerangs', 'ice-breakers', 'avalanche-aces', 'arctic-angels', 'backhand-blossoms', 'lunar-lillies', 'desert-roses', 'net-novas'];

const CHAMPS = [
  { title: 'Desert Falcons', tag: "Men's Franchise League · Season 3", line: 'First title. 14–8 in the Grand Final over Sonic Viboras.', img: '/logos/desert-falcons.webp', to: '/leagues', c1: '#c8792b', c2: '#3a1d0b' },
  { title: 'Backhand Blossoms', tag: 'Ladies Franchise League · Season 2', line: 'First title. 7–6 over Lunar Lillies in a final that went the distance.', img: '/logos/backhand-blossoms.webp', to: '/leagues?league=ladies', c1: '#d9488f', c2: '#2a0d22' },
  { title: 'LP Honey Badgers', tag: 'LP Legacy League · Inaugural', line: 'Champions of the first Legacy League. Cheetahs second, Rhinos third.', img: '/legacy/lp-honey-badgers.jpeg', to: '/leagues?league=legacy', c1: '#8fb021', c2: '#0e1606' },
  { title: 'The Kruger Cup', tag: 'Padel 24 · October 2026', line: 'Uwaiz Patel & M Ashraf Arabi won the Championship final.', img: '/kruger-cup/assets/lion-hero.webp', to: '/kruger-cup-2026', c1: '#e0a24a', c2: '#20140a', cover: true },
  { title: 'The Daisy Cup', tag: 'Ladies pairs · November 2026', line: 'Jeanetta & Marli won the first Daisy Cup.', glyph: 'daisy', to: '/wrap-2026', c1: '#f2c94c', c2: '#2b1530' },
  { title: '3rd in SA', tag: '360 Super Cup · National', line: 'Lowveld Padel finishes third in the country. 20 matches, 10 wins, 28 points.', glyph: '3RD', to: '/360-super-cup', c1: '#2f7df6', c2: '#071535' },
];

const STATS = [
  { n: 3, suf: '', label: 'Franchise seasons played' },
  { n: 5, suf: '', label: 'Titles decided in 2026' },
  { n: 48, suf: '', label: 'Players in the Legacy League' },
  { n: 3, suf: 'rd', label: 'In South Africa at the 360 Super Cup' },
];

const TILES = [
  { to: '/live', k: 'Live', t: 'Match centre', d: 'Scores rubber by rubber' },
  { to: '/standings', k: 'Tables', t: 'Standings', d: 'Every league, every round' },
  { to: '/rankings', k: 'LP Rating', t: 'Rankings', d: 'Elo ratings for every player' },
  { to: '/players', k: 'People', t: 'Players', d: 'Profiles, form and history' },
  { to: '/franchises', k: 'Teams', t: 'Franchises', d: 'Squads, captains and drafts' },
  { to: '/hall-of-fame', k: 'Legends', t: 'Hall of Fame', d: 'Champions and records' },
  { to: '/tv', k: 'Watch', t: 'Lowveld TV', d: 'Highlights and match-day' },
  { to: '/shop', k: 'Kit', t: 'Shop', d: 'Official Lowveld Padel gear' },
];

export default function HomeX() {
  const root = useRef(null), canvas = useRef(null);

  useEffect(() => {
    const el = root.current; if (!el) return undefined;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = matchMedia('(max-width: 760px)').matches;
    let court = null, alive = true, io;
    // smooth scroll (home page only), driven by GSAP's ticker so pins stay in sync
    let lenis = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(lenisTick); gsap.ticker.lagSmoothing(0);
    }
    function lenisTick(time) { lenis && lenis.raf(time * 1000); }

    // loader: court outline draws while the 3D court loads, then the screen splits open
    const counter = { v: 0 }, loadN = el.querySelector('.hx-load-n');
    const count = gsap.to(counter, { v: 86, duration: 1.6, ease: 'power2.out', onUpdate: () => { loadN.textContent = Math.round(counter.v); } });
    let opened = false;
    const open = () => {
      if (opened || !alive) return; opened = true; count.kill();
      gsap.timeline()
        .to(counter, { v: 100, duration: .35, ease: 'power1.out', onUpdate: () => { loadN.textContent = Math.round(counter.v); } })
        .to('.hx-loader', { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'power4.inOut' })
        .add(() => { court && court.intro(); el.classList.add('hx-ready'); }, '-=.5')
        .from('.hx-word .hx-ch', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: .035 }, '-=.35')
        .from('.hx-hero-foot > *', { y: 24, opacity: 0, duration: .8, ease: 'power3.out', stagger: .08 }, '-=.6');
    };
    import('../lib/court3d.js').then(({ createCourt }) => {
      if (!alive || !canvas.current) return;
      try { court = createCourt(canvas.current, { mobile, reduced }); } catch (e) { el.classList.add('hx-no3d'); }
      if (court) { io = new IntersectionObserver(([en]) => court && court.setRunning(en.isIntersecting), { threshold: 0 }); io.observe(canvas.current); }
      setTimeout(open, reduced ? 0 : 1500);
    }).catch(() => { el.classList.add('hx-no3d'); open(); });
    setTimeout(open, 4500);

    // padel-ball cursor on desktop
    const cur = el.querySelector('.hx-cursor'); let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy, curRaf = 0;
    const onMove = e => { tx = e.clientX; ty = e.clientY; const hot = e.target.closest && e.target.closest('a,button'); cur.classList.toggle('hot', !!hot); };
    const curLoop = () => { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; curRaf = requestAnimationFrame(curLoop); };
    if (!mobile && !reduced) { addEventListener('pointermove', onMove, { passive: true }); curLoop(); el.classList.add('hx-has-cursor'); }
    const onPointer = e => court && court.setPointer(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5);
    if (!mobile) addEventListener('pointermove', onPointer, { passive: true });

    const ctx = gsap.context(() => {
      // hero: title splits apart, court camera swoops down to the baseline
      const ht = gsap.timeline({ scrollTrigger: { trigger: '.hx-hero', start: 'top top', end: window.innerWidth < 760 ? '+=55%' : '+=120%', scrub: .6, pin: true, onUpdate: s => court && court.setProgress(s.progress) } });
      ht.to('.hx-w1', { xPercent: -60, opacity: .0, ease: 'none' }, 0)
        .to('.hx-w2', { xPercent: 60, opacity: .0, ease: 'none' }, 0)
        .to('.hx-hero-foot', { y: -60, opacity: 0, ease: 'none' }, 0)
        .to('.hx-scrim', { opacity: .2, ease: 'none' }, 0)
        .fromTo('.hx-serve', { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: 'none', duration: .35 }, .6);

      // season 4: giant S4 outline fills as you scroll
      gsap.fromTo('.hx-s4-fill', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', ease: 'none', scrollTrigger: { trigger: '.hx-s4', start: 'top 75%', end: 'center 45%', scrub: true } });
      gsap.from('.hx-s4-copy > *', { y: 40, opacity: 0, stagger: .1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.hx-s4', start: 'top 70%' } });

      // champions: pinned horizontal track on wide screens
      const track = el.querySelector('.hx-track');
      if (!mobile && track) {
        const dist = () => track.scrollWidth - innerWidth + 64;
        gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.hx-champs', start: 'top top', end: () => '+=' + dist(), scrub: .6, pin: true, invalidateOnRefresh: true } });
      }
      if (mobile) gsap.utils.toArray('.hx-card').forEach(c => gsap.from(c, { y: 50, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 92%' } }));
      else gsap.from('.hx-card', { y: 80, opacity: 0, duration: 1, ease: 'power3.out', stagger: .08, scrollTrigger: { trigger: '.hx-champs', start: 'top 70%' } });

      // cards tilt toward the pointer
      if (!mobile) el.querySelectorAll('.hx-card').forEach(c => {
        c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; gsap.to(c, { rotateY: x * 14, rotateX: -y * 14, duration: .4, ease: 'power2.out', transformPerspective: 900 }); c.style.setProperty('--gx', (x + .5) * 100 + '%'); c.style.setProperty('--gy', (y + .5) * 100 + '%'); });
        c.addEventListener('pointerleave', () => gsap.to(c, { rotateY: 0, rotateX: 0, duration: .8, ease: 'elastic.out(1,.5)' }));
      });

      // numbers count up
      gsap.utils.toArray('.hx-num b').forEach(b => {
        const n = +b.dataset.n, o = { v: 0 };
        gsap.to(o, { v: n, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: b, start: 'top 85%' }, onUpdate: () => { b.textContent = Math.round(o.v); } });
      });
      gsap.from('.hx-tile', { y: 50, opacity: 0, duration: .7, ease: 'power3.out', stagger: .06, scrollTrigger: { trigger: '.hx-explore', start: 'top 75%' } });
    }, el);

    return () => { alive = false; ctx.revert(); io && io.disconnect(); court && court.dispose(); removeEventListener('pointermove', onPointer); removeEventListener('pointermove', onMove); cancelAnimationFrame(curRaf); if (lenis) { gsap.ticker.remove(lenisTick); lenis.destroy(); } };
  }, []);

  const split = w => [...w].map((c, i) => <span className="hx-ch" key={i}>{c}</span>);

  return <main className="hx" ref={root}>
    <div className="hx-loader" aria-hidden="true">
      <svg viewBox="0 0 200 100" className="hx-load-court"><rect x="2" y="2" width="196" height="96" /><line x1="100" y1="2" x2="100" y2="98" /><line x1="32" y1="2" x2="32" y2="98" /><line x1="168" y1="2" x2="168" y2="98" /><line x1="32" y1="50" x2="168" y2="50" /></svg>
      <div className="hx-load-row"><span>Lowveld Padel</span><b className="hx-load-n">0</b></div>
    </div>
    <div className="hx-cursor" aria-hidden="true" />
    <section className="hx-hero" aria-labelledby="hx-title">
      <canvas ref={canvas} className="hx-court" aria-hidden="true" />
      <div className="hx-scrim" aria-hidden="true" />
      <h1 id="hx-title" className="hx-title"><span className="hx-word hx-w1">{split('LOWVELD')}</span><span className="hx-word hx-w2">{split('PADEL')}</span></h1>
      <div className="hx-hero-foot">
        <p>Franchise leagues, cups and the players who make them. Live scores, ratings and every season since day one.</p>
        <div className="hx-ctas"><Link className="hx-btn hx-solid" to="/register?event=mens-franchise">Register for Season 4</Link><Link className="hx-btn" to="/live">Live scores</Link></div>
      </div>
      <div className="hx-serve" aria-hidden="true"><span>Ready.</span><span>Serve.</span></div>
      <div className="hx-scroll" aria-hidden="true"><i /> Scroll</div>
    </section>

    <section className="hx-logos" aria-label="Franchises">
      <div className="hx-marquee">{[...LOGOS, ...LOGOS].map((l, i) => <img key={i} src={`/logos/${l}.webp`} alt={i < LOGOS.length ? l.replace(/-/g, ' ') : ''} loading="lazy" />)}</div>
    </section>

    <section className="hx-s4" aria-labelledby="hx-s4-title">
      <div className="hx-s4-mark" aria-hidden="true"><span className="hx-s4-line">S4</span><span className="hx-s4-fill">S4</span></div>
      <div className="hx-s4-copy">
        <span className="hx-kicker"><i className="hx-dot" /> Registration open</span>
        <h2 id="hx-s4-title">Men's Franchise League <em>Season 4</em></h2>
        <p>New season. New draft. New rivalries. The title is open again, with the first serve planned for February or March 2027.</p>
        <Link className="hx-btn hx-solid" to="/register?event=mens-franchise">Register for Season 4 →</Link>
      </div>
    </section>

    <section className="hx-champs" aria-labelledby="hx-champs-title">
      <div className="hx-champs-head"><span className="hx-kicker">2026 · The year in review</span><h2 id="hx-champs-title">Five titles.<br />One national podium.</h2><Link to="/wrap-2026" className="hx-link">See the full 2026 Wrap →</Link></div>
      <div className="hx-track">
        {CHAMPS.map((c, i) => <Link to={c.to} className="hx-card" key={c.title} style={{ '--c1': c.c1, '--c2': c.c2 }}>
          <div className={`hx-card-art${c.cover ? ' cover' : ''}`}>
            {c.img && <img src={c.img} alt="" loading="lazy" />}
            {c.glyph === 'daisy' && <svg viewBox="0 0 100 100" className="hx-daisy" aria-hidden="true">{[...Array(12)].map((_, k) => <ellipse key={k} cx="50" cy="24" rx="8" ry="22" transform={`rotate(${k * 30} 50 50)`} />)}<circle cx="50" cy="50" r="12" /></svg>}
            {c.glyph === '3RD' && <span className="hx-glyph">3<sup>RD</sup></span>}
          </div>
          <div className="hx-card-body"><span className="hx-card-n">0{i + 1}</span><span className="hx-card-tag">{c.tag}</span><h3>{c.title}</h3><p>{c.line}</p></div>
        </Link>)}
      </div>
    </section>

    <section className="hx-numbers" aria-label="Lowveld Padel in numbers">
      {STATS.map(s => <div className="hx-num" key={s.label}><span><b data-n={s.n}>{s.n}</b>{s.suf}</span><small>{s.label}</small></div>)}
    </section>

    <section className="hx-explore" aria-labelledby="hx-explore-title">
      <h2 id="hx-explore-title" className="hx-h2">Everything Lowveld Padel</h2>
      <div className="hx-tiles">{TILES.map(t => <Link key={t.to} to={t.to} className="hx-tile"><span className="hx-kicker">{t.k}</span><b>{t.t}</b><small>{t.d}</small><i aria-hidden="true">→</i></Link>)}</div>
    </section>
  </main>;
}
