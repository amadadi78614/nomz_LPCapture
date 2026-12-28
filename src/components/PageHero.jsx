import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { heroFor, nextFor, VIEWS } from '../config/pageHeroes';
import '../styles/page-hero.css';

const PHONE = '(max-width: 760px)';
const SLATS = [0, 1, 2, 3, 4, 5];
const artOf = (view, phone) => `/courts/${view}-${phone ? 'm' : 'd'}.webp`;
const usePhone = () => { const [p, set] = useState(() => matchMedia(PHONE).matches); useEffect(() => { const m = matchMedia(PHONE), f = () => set(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []); return p; };

/** The court picture in one colour. The picture is black and white; the colour comes from the page. */
function Court({ hero, phone, ball }) {
  const [x, y] = VIEWS[hero.view][phone ? 'm' : 'd'];
  return (
    <div className="ph-court" style={{ '--tone': hero.tone, backgroundImage: `url(${artOf(hero.view, phone)})` }}>
      {ball && <i className="ph-ball" style={{ left: `${x * 100}%`, top: `${y * 100}%` }} />}
    </div>
  );
}

/** Opening of every page except home. On a page change six glass panels turn once to show the new court, then everything stays still. */
export default function PageHero() {
  const { pathname, search } = useLocation();
  const phone = usePhone();
  const hero = heroFor(pathname, search);
  const key = hero ? `${hero.a}|${hero.b}|${hero.view}|${hero.tone}` : '';
  const last = useRef(null);
  const [turn, setTurn] = useState(null); // the court we are leaving, while the panels turn

  useEffect(() => {
    document.body.classList.toggle('has-hero', !!hero);
    document.body.classList.toggle('keep-h1', !!hero?.own);
    document.body.style.setProperty('--tone', hero?.tone || '#1d63c9');
    if (!hero) { last.current = null; setTurn(null); return undefined; }
    const before = last.current; last.current = hero;
    if (!before || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    // hold the old court until the new picture is here, but never for long
    let live = true, t = 0;
    setTurn({ hero: before, go: false });
    const im = new Image(); im.src = artOf(hero.view, phone);
    // two frames later, so the new page has been drawn and the panels turn without a hitch
    const start = () => { if (!live) return; live = false; requestAnimationFrame(() => requestAnimationFrame(() => setTurn((x) => x && { hero: before, go: true }))); t = setTimeout(() => setTurn(null), 1150); };
    im.decode().then(start, start); const cap = setTimeout(start, 600);
    return () => { live = false; clearTimeout(cap); clearTimeout(t); };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!hero) return null;
  const long = Math.max(hero.a.length, hero.b.length);
  return (
    <div className="ph" aria-hidden="true">
      <Court key={`c${key}`} hero={hero} phone={phone} ball />
      {turn && (
        <div className={`ph-slats${turn.go ? ' go' : ''}`}>
          {SLATS.map((i) => <div key={i} className="ph-slat" style={{ '--i': i }}><div className="ph-slice"><Court hero={turn.hero} phone={phone} /></div></div>)}
        </div>
      )}
      <div className="ph-shade" />
      <div className="ph-title" key={`t${key}`} style={{ '--n': long }}>
        <span className="ph-line"><span>{hero.a}</span></span>
        {hero.b && <span className="ph-line ph-out"><span>{hero.b}</span></span>}
      </div>
    </div>
  );
}

/** Foot of each page: the next page's court, colour and name as one big link. */
export function NextPage() {
  const { pathname } = useLocation();
  const phone = usePhone();
  const n = nextFor(pathname);
  if (!n) return null;
  return (
    <Link to={n.to} className="ph-next" style={{ '--tone': n.tone, '--n': n.a.length + n.b.length + 1 }}>
      <Court hero={n} phone={phone} />
      <span className="ph-next-in"><small>Next</small><b>{n.a} <em>{n.b}</em>&nbsp;<i aria-hidden="true">→</i></b></span>
    </Link>
  );
}
