import LadiesFinalGallery from "./components/LadiesFinalGallery";
import NomzSignature from './components/NomzSignature.jsx';
import {CartProvider} from './commerce/store';
const Cart = lazy(() => import('./pages/Cart'));
const AdminOrders = lazy(() => import('./pages/AdminOrders'));
import './commerce/commerce.css';
import { BrowserRouter, Routes, Route, useLocation,useNavigationType, Navigate, Link } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import { LiveTicker } from './components/ui';
import SiteVibe from './components/SiteVibe';
import PageHero, { NextPage } from './components/PageHero';
import { TopBar, BottomNav } from './components/SiteNavigation';
import { HardNavigationGuard, SiteErrorBoundary } from './components/SiteReliability';
import { MatchPage, Players, PlayerProfile, Franchises, FranchiseHub, NewsCentre, SponsorCentre, More } from './pages/public';
import HomeV3 from './pages/HomeV3';
const HomeX = lazy(() => import('./pages/HomeX'));
const KrugerCup2026 = lazy(() => import('./pages/KrugerCup2026'));
const Wrap2026 = lazy(() => import('./pages/Wrap2026'));
import MatchCentreV2 from './pages/MatchCentreV2';
import StandingsV2 from './pages/StandingsV2';
import RankingsV2 from './pages/RankingsV2';
const Registration = lazy(() => import('./pages/Registration').then((m) => ({ default: m.Registration })));
const Privacy = lazy(() => import('./pages/Privacy'));
const Shop = lazy(() => import('./pages/Shop'));
const dashboards = () => import('./pages/dashboards');
const AdminDashboard = lazy(() => dashboards().then((m) => ({ default: m.AdminDashboard })));
const CaptainDashboard = lazy(() => dashboards().then((m) => ({ default: m.CaptainDashboard })));
const CommissionerDashboard = lazy(() => dashboards().then((m) => ({ default: m.CommissionerDashboard })));
const SponsorAnalytics = lazy(() => dashboards().then((m) => ({ default: m.SponsorAnalytics })));
const LowveldTV = lazy(() => import('./pages/tv'));
const community = () => import('./pages/community');
const Rivalries = lazy(() => community().then((m) => ({ default: m.Rivalries })));
const RivalryPage = lazy(() => community().then((m) => ({ default: m.RivalryPage })));
const HallOfFame = lazy(() => community().then((m) => ({ default: m.HallOfFame })));
const DraftHistory = lazy(() => community().then((m) => ({ default: m.DraftHistory })));
const Dynasty = lazy(() => community().then((m) => ({ default: m.Dynasty })));
const FanZone = lazy(() => community().then((m) => ({ default: m.FanZone })));
const leaguesOld = () => import('./pages/leagues');
const LegacyFranchise = lazy(() => leaguesOld().then((m) => ({ default: m.LegacyFranchise })));
const Predictor = lazy(() => leaguesOld().then((m) => ({ default: m.Predictor })));
const Community = lazy(() => leaguesOld().then((m) => ({ default: m.Community })));
const SportsHub = lazy(() => leaguesOld().then((m) => ({ default: m.SportsHub })));
const SuperCup360 = lazy(() => import('./pages/SuperCup360'));
import { Leagues } from './pages/leagues_new';
const AllTimeSeason1 = lazy(() => import('./pages/AllTimeSeason1').then((m) => ({ default: m.AllTimeSeason1 })));
const LadiesSeason2Franchise = lazy(() => import('./pages/LadiesSeason2').then((m) => ({ default: m.LadiesSeason2Franchise })));
import { NotFound } from './pages/public';
const AdminRegistrations = lazy(() => import('./pages/AdminRegistrations'));
import { metaForPath } from './config/routeMeta';

function PageTitle(){const{pathname}=useLocation();useEffect(()=>{const m=metaForPath(pathname);document.title=m.title;const d=document.querySelector('meta[name="description"]');if(d)d.setAttribute('content',m.description);},[pathname]);return null;}
function PageLoading(){return <main className="page" aria-busy="true"><div className="skeleton" style={{height:28,width:220,borderRadius:8,marginBottom:14}}/><div className="skeleton" style={{height:160,borderRadius:14}}/></main>;}
// A new page starts at the top; Back returns to where you were on the page before.
const seen=new Map();
function ScrollTop(){const{pathname,search,key}=useLocation();const how=useNavigationType();
  useEffect(()=>{const y=how==='POP'?seen.get(key)||0:0;window.scrollTo(0,0);const t=y?setTimeout(()=>window.scrollTo(0,y),120):0;
    const save=()=>seen.set(key,window.scrollY);const ready=setTimeout(()=>addEventListener('scroll',save,{passive:true}),300);
    return()=>{clearTimeout(t);clearTimeout(ready);removeEventListener('scroll',save);};},[pathname,search]);return null;}
function LeagueContextBackNav(){const{pathname}=useLocation();let to=null,label=null;if(pathname.startsWith('/ladies-franchise/')){to='/leagues?league=ladies';label='Ladies Franchise League';}else if(pathname.startsWith('/legacy-franchise/')){to='/leagues?league=legacy';label='LP Legacy League';}else if(pathname.startsWith('/franchise/')){to='/leagues';label="Men's Franchise League";}if(!to)return null;return <div style={{maxWidth:1240,margin:'10px auto 0',padding:'0 18px'}}><Link to={to} style={{display:'inline-flex',alignItems:'center',gap:7,fontSize:12,fontWeight:700,color:'var(--muted)',textDecoration:'none',padding:'8px 11px',border:'1px solid var(--line)',borderRadius:10,background:'var(--card)'}}>← Back to Leagues <span style={{opacity:.65}}>· {label}</span></Link></div>;}
function SiteRoutes(){return <div className="shell"><a href="#main" className="skip-link">Skip to content</a><LiveTicker/><TopBar/><PageHero/><LeagueContextBackNav/><div id="main" tabIndex={-1} style={{outline:'none'}}><Suspense fallback={<PageLoading/>}><Routes><Route path="/cart" element={<Cart/>}/><Route path="/admin/orders" element={<AdminOrders/>}/>
<Route path="/" element={<HomeX/>}/><Route path="/classic" element={<HomeV3/>}/><Route path="/next" element={<Navigate to="/" replace/>}/><Route path="/gallery" element={<main className="page hv3"><h1 className="display">Photo Gallery</h1><LadiesFinalGallery/></main>}/><Route path="/kruger-cup-2026" element={<KrugerCup2026/>}/><Route path="/wrap-2026" element={<Wrap2026/>}/><Route path="/live" element={<MatchCentreV2/>}/><Route path="/match/:id" element={<MatchPage/>}/><Route path="/standings" element={<StandingsV2/>}/><Route path="/players" element={<Players/>}/><Route path="/player/:id" element={<PlayerProfile/>}/><Route path="/franchises" element={<Franchises/>}/><Route path="/franchise/:id" element={<FranchiseHub/>}/><Route path="/ladies-franchise/:id" element={<LadiesSeason2Franchise/>}/><Route path="/rankings" element={<RankingsV2/>}/><Route path="/tv" element={<LowveldTV/>}/><Route path="/rivalries" element={<Rivalries/>}/><Route path="/rivalry/:id" element={<RivalryPage/>}/><Route path="/hall-of-fame" element={<HallOfFame/>}/><Route path="/draft" element={<DraftHistory/>}/><Route path="/dynasty" element={<Dynasty/>}/><Route path="/fan-zone" element={<FanZone/>}/><Route path="/360-super-cup" element={<SuperCup360/>}/><Route path="/cups" element={<Navigate to="/360-super-cup" replace/>}/><Route path="/road-to-360" element={<Navigate to="/360-super-cup" replace/>}/><Route path="/road-to-360-super-cup" element={<Navigate to="/360-super-cup" replace/>}/><Route path="/legacy-league" element={<Navigate to="/leagues?league=legacy" replace/>}/><Route path="/legacy-franchise/:id" element={<LegacyFranchise/>}/><Route path="/predictor" element={<Predictor/>}/><Route path="/community" element={<Community/>}/><Route path="/sports-hub" element={<SportsHub/>}/><Route path="/news" element={<NewsCentre/>}/><Route path="/sponsors" element={<SponsorCentre/>}/><Route path="/more" element={<More/>}/><Route path="/admin/registrations" element={<AdminRegistrations/>}/><Route path="/admin" element={<AdminDashboard/>}/><Route path="/captain" element={<CaptainDashboard/>}/><Route path="/commissioner" element={<CommissionerDashboard/>}/><Route path="/sponsor-analytics" element={<SponsorAnalytics/>}/><Route path="/leagues" element={<Leagues/>}/><Route path="/all-time-rankings" element={<AllTimeSeason1/>}/><Route path="/shop" element={<Shop/>}/><Route path="/register" element={<Registration/>}/><Route path="/privacy" element={<Privacy/>}/><Route path="/popia" element={<Navigate to="/privacy" replace/>}/><Route path="/not-found" element={<NotFound/>}/><Route path="*" element={<NotFound/>}/>
</Routes></Suspense></div><NextPage/><BottomNav/><div style={{maxWidth:1240,margin:'25px auto 80px',padding:'0 18px',textAlign:'center',fontSize:11,color:'var(--muted)'}}><Link to="/privacy" style={{color:'inherit'}}>Privacy & POPIA</Link><div style={{marginTop:12,color:'#d9f24a'}}><NomzSignature label="" size={42}/></div></div></div>;}
export default function App(){return <BrowserRouter basename={import.meta.env.BASE_URL}><ScrollTop/><PageTitle/><SiteVibe/><HardNavigationGuard/><SiteErrorBoundary><CartProvider><SiteRoutes/></CartProvider></SiteErrorBoundary></BrowserRouter>;}
