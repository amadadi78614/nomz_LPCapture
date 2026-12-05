import { Link } from 'react-router-dom';
import useReveal from '../hooks/useReveal';
import '../styles/wrap2026.css';

// Lowveld Padel 2026 Wrap: the year's champions, in the order they were crowned
const MOMENTS = [
  {
    date: '14 August 2026', tag: 'First title', event: "Men's Franchise League",
    title: 'Desert Falcons', line: 'Champions for the first time',
    detail: 'Won Season 3, beating Sonic Viboras 4–2 on rubbers (14–8 in games) in the Grand Final at Padel 24.',
    img: '/logos/desert-falcons.webp', logo: true, link: '/leagues', cta: 'See the league',
  },
  {
    date: '22 August 2026', tag: 'Champions', event: 'Legacy League',
    title: 'LP Honey Badgers', line: 'Legacy League champions',
    detail: 'Top of the six-team table after 14 match days at Play 360.',
    img: '/legacy/lp-honey-badgers.jpeg', link: '/leagues?league=legacy', cta: 'Final table',
  },
  {
    date: '10 October 2026', tag: 'Kruger Cup', event: 'The Kruger Cup',
    title: 'Uwaiz Patel & M Ashraf Arabi', line: 'Championship winners',
    detail: 'Won the Championship final against Yusuf Packery & Ahmed Mungalee. Scharl & Jude van den Berg took the Challenger division.',
    link: '/kruger-cup-2026', cta: 'Kruger Cup recap',
  },
  {
    date: '22 October 2026', tag: 'First title', event: 'Ladies Franchise League',
    title: 'Backhand Blossoms', line: 'Champions for the first time',
    detail: 'Edged Lunar Lillies 7–6 in the final at Play 360.',
    img: '/ladies-champions-2026.webp', link: '/leagues?league=ladies', cta: 'See the league',
  },
  {
    date: '28 November 2026', tag: 'Daisy Cup', event: 'The Daisy Cup',
    title: 'Jeanetta & Marli', line: 'Daisy Cup champions',
    detail: 'Amani & Deeja won the Plate.',
    img: '/events/daisy-cup-2026.webp',
  },
  {
    tag: 'National', event: '360 Super Cup, Johannesburg',
    title: 'Lowveld Padel', line: 'Third in the country',
    detail: '20 matches, 10 wins and a +7 game difference against the best clubs in South Africa.',
    link: '/360-super-cup', cta: 'Super Cup story',
  },
];

export default function Wrap2026() {
  useReveal();
  return (
    <main className="page wrap26">
      <header className="wrap26-hero">
        <p className="wrap26-kicker">Lowveld Padel</p>
        <h1>2026 <span>Wrap</span></h1>
        <p className="wrap26-lead">Two first-time champions, a new cup and third place in the country. The year's winners, in the order they lifted the trophy.</p>
        <ul className="wrap26-stats" aria-label="2026 in numbers">
          <li><b>5</b><span>titles decided</span></li>
          <li><b>2</b><span>first-ever champions</span></li>
          <li><b>3</b><span>leagues played</span></li>
          <li><b>3rd</b><span>in South Africa</span></li>
        </ul>
      </header>

      <ol className="wrap26-list">
        {MOMENTS.map((m, i) => (
          <li key={m.title} className="wrap26-card reveal" style={{ '--i': i }}>
            {m.img && <img src={m.img} alt={`${m.title}, ${m.event}`} loading="lazy" className={m.logo ? 'logo' : undefined} />}
            <div className="wrap26-body">
              <p className="wrap26-meta"><span className={`wrap26-tag${m.tag === 'First title' ? ' first' : ''}`}>{m.tag}</span>{m.event}{m.date ? ` · ${m.date}` : ''}</p>
              <h2>{m.title}</h2>
              <p className="wrap26-line">{m.line}</p>
              <p className="wrap26-detail">{m.detail}</p>
              {m.link && <Link to={m.link} className="wrap26-link">{m.cta} →</Link>}
            </div>
          </li>
        ))}
      </ol>

      <section className="wrap26-next reveal">
        <p className="wrap26-kicker">Next up</p>
        <h2>Men's Franchise League Season 4</h2>
        <p>Registrations are open. Who lifts the trophy in 2027?</p>
        <Link to="/register" className="btn s4-cta">Register for Season 4</Link>
      </section>
    </main>
  );
}
