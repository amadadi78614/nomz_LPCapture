import DaisyCupFeature from '../components/DaisyCupFeature';
import { Season4Hero } from '../components/Season4Registration';
import { DAISY_CUP, isUpcoming } from '../config/events';
import useReveal from '../hooks/useReveal';
import { Link } from 'react-router-dom';
import '../styles/home-v3.css';
import '../styles/grand-final.css';
import '../styles/wrap2026.css';

const WRAP_CHAMPS = [
  ['Desert Falcons', "Men's Season 3 · first title"],
  ['LP Honey Badgers', 'Legacy League'],
  ['Uwaiz Patel & M Ashraf Arabi', 'Kruger Cup'],
  ['Backhand Blossoms', 'Ladies Season 2 · first title'],
  ['Jeanetta & Marli', 'Daisy Cup'],
  ['Lowveld Padel', '3rd at the 360 Super Cup'],
];

export default function HomeV3() {
  useReveal();
  return <main className="hv3 gf-home">
    {isUpcoming(DAISY_CUP) && <DaisyCupFeature/>}
    <Season4Hero compact/>
    <section className="wrap26-home" aria-labelledby="wrap-title">
      <div className="wrap26-home-copy">
        <span className="wrap26-kicker">Lowveld Padel · The year in review</span>
        <h1 id="wrap-title">2026 <span>Wrap</span></h1>
        <p>Two first-time champions, a new cup and third place in the country.</p>
        <Link to="/wrap-2026" className="btn s4-cta">See the 2026 Wrap →</Link>
      </div>
      <ul className="wrap26-home-list">
        {WRAP_CHAMPS.map(([title, what]) => <li key={title}><b>{title}</b><span>{what}</span></li>)}
      </ul>
    </section>
    <section className="reveal" aria-label="Kruger Cup 2026" style={{margin:'16px auto 22px',padding:'22px 23px',border:'1px solid #ad8147',borderRadius:18,background:'linear-gradient(105deg,#101722,#271c13)',color:'#ffdb9e',display:'flex',gap:20,alignItems:'center',justifyContent:'space-between',flexWrap:'wrap'}}>
      <div style={{flex:'1 1 250px'}}>
        <p style={{fontSize:11,fontWeight:800,letterSpacing:2,margin:'0 0 7px',color:'#e8b363'}}>SATURDAY · 10 OCTOBER 2026 · PADEL 24</p>
        <h2 style={{fontFamily:'Georgia,serif',fontSize:'clamp(24px,4vw,35px)',margin:'0 0 6px',color:'#f9d39a'}}>THE KRUGER CUP</h2>
        <p style={{fontSize:14,margin:0,color:'#f3e8d6'}}>Relive the tournament: winners, standout pairs, match-day highlights and event memories.</p>
      </div>
      <a href="/kruger-cup-2026" style={{minHeight:48,background:'linear-gradient(130deg,#f1b654,#e4c084)',color:'#131820',fontWeight:800,borderRadius:10,textDecoration:'none',display:'inline-flex',justifyContent:'center',alignItems:'center',padding:'12px 19px',flex:'0 0 auto'}}>🏆 Explore Kruger Cup 2026 →</a>
    </section>
    <section className="hv3-channel-section reveal">
      <div className="hv3-section-heading"><div><span className="hv3-kicker">FROM ACROSS LOWVELD PADEL</span><h2>Champions and national pride.</h2></div><p>Recent titles across our leagues and cups.</p></div>
      <div className="hv3-destination-grid">
        <Link to="/360-super-cup" className="hv3-destination press"><span className="hv3-kicker">360 SUPER CUP · 2026</span><h3>Lowveld finishes third nationally.</h3><p>20 matches. 10 wins. 28 points. A +7 game differential.</p><b>Relive the Super Cup →</b></Link>
        <Link to="/leagues?league=legacy" className="hv3-destination press"><span className="hv3-kicker">LEGACY LEAGUE · COMPLETE</span><h3>Honey Badgers make history.</h3><p>LP Cheetahs finish second and LP Rhinos complete the inaugural podium.</p><b>Celebrate the Legacy →</b></Link>
        <Link to="/leagues" className="hv3-destination press"><span className="hv3-kicker">MEN'S SEASON 3 · COMPLETE</span><h3>Desert Falcons crowned champions.</h3><p>A 14–8 Grand Final victory over Sonic Viboras sealed the title.</p><b>Explore Season 3 →</b></Link>
      </div>
    </section>

  </main>;
}
