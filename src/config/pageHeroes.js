// The opening of every page: two lines of lettering, a colour, and which of the eight court pictures it uses.
// The home page is not listed here, it has its own live 3D court.
import { franchiseById, playerById, rivalryById, legacyFranchiseById, FIXTURES, FRANCHISES } from '../data/seed';

// Where the ball sits in each picture (public/courts/<view>-d.webp and -m.webp for phones), as a share of its width and height.
export const VIEWS = {
  corner: { d: [0.521, 0.470], m: [0.532, 0.477] },
  eye: { d: [0.428, 0.462], m: [0.386, 0.471] },
  glass: { d: [0.532, 0.437], m: [0.549, 0.454] },
  high: { d: [0.561, 0.474], m: [0.597, 0.480] },
  lights: { d: [0.523, 0.432], m: [0.535, 0.451] },
  net: { d: [0.470, 0.404], m: [0.453, 0.429] },
  side: { d: [0.391, 0.422], m: [0.329, 0.442] },
  top: { d: [0.424, 0.590], m: [0.380, 0.568] }
};

const P = {
  '/live': ['Match', 'Centre', '#c81e3a', 'net'],
  '/leagues': ['The', 'Leagues', '#1d63c9', 'high'],
  '/standings': ['Log', 'Tables', '#0b7f86', 'top'],
  '/rankings': ['LP', 'Ratings', '#1c8a45', 'eye'],
  '/all-time-rankings': ['All-time', 'Rankings', '#6d3bc4', 'side'],
  '/players': ['The', 'Players', '#5a35d6', 'eye'],
  '/franchises': ['The', 'Franchises', '#cf4a12', 'corner'],
  '/hall-of-fame': ['Hall of', 'Fame', '#b07a08', 'lights'],
  '/dynasty': ['Dynasty', 'Tracker', '#a3341a', 'high'],
  '/rivalries': ['The', 'Rivalries', '#b3123f', 'net'],
  '/draft': ['Draft &', 'Auction', '#0c7f5b', 'top'],
  '/news': ['News', 'Centre', '#1560d4', 'glass'],
  '/tv': ['Lowveld', 'TV', '#7424cc', 'side'],
  '/gallery': ['Photo', 'Gallery', '#b8246c', 'glass'],
  '/community': ['The', 'Community', '#0f8a4c', 'corner'],
  '/fan-zone': ['Fan', 'Zone', '#cf1f6c', 'lights'],
  '/predictor': ['Match', 'Predictor', '#0a84a8', 'top'],
  '/sports-hub': ['Sports', 'Hub', '#2d49c4', 'side'],
  '/360-super-cup': ['360', 'Super Cup', '#b07a08', 'lights'],
  '/kruger-cup-2026': ['Kruger', 'Cup', '#8a6a1c', 'corner'],
  '/wrap-2026': ['2026', 'Wrap', '#c2470f', 'lights'],
  '/shop': ['The', 'Shop', '#d9480f', 'glass'],
  '/cart': ['Your', 'Cart', '#d9480f', 'net'],
  '/sponsors': ['Our', 'Partners', '#3446ab', 'high'],
  '/register': ['Register', 'to play', '#6f8f0c', 'eye'],
  '/privacy': ['Privacy', '& POPIA', '#41557c', 'top'],
  '/more': ['More', 'padel', '#1d63c9', 'corner'],
};
// Pages whose own headline says something the lettering above it does not.
const KEEP = new Set(['/360-super-cup', '/shop', '/sponsors']);
const LEAGUE = { ladies: ['Ladies', 'League', '#b8246c', 'side'], legacy: ['Legacy', 'League', '#a86a0a', 'corner'], mens: ["Men's", 'League', '#1d63c9', 'high'] };

const two = (name) => { const w = String(name).trim().split(/\s+/); return w.length < 2 ? [w[0], ''] : w.length === 2 ? w : [w.slice(0, -1).join(' '), w[w.length - 1]]; };
const team = (fr, tone, view) => { const [a, b] = two(fr.name); return { a, b, tone, view, own: true }; };

export function heroFor(pathname, search = '') {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (path === '/leagues') { const l = LEAGUE[new URLSearchParams(search).get('league')]; if (l) return { a: l[0], b: l[1], tone: l[2], view: l[3] }; }
  if (P[path]) { const [a, b, tone, view] = P[path]; return { a, b, tone, view, own: KEEP.has(path) }; }
  const [, kind, id] = path.split('/');
  if (kind === 'franchise' || kind === 'ladies-franchise') { const fr = FRANCHISES.find((f) => f.id === id); return fr ? team(fr, `var(--fr-${id})`, 'eye') : null; }
  if (kind === 'legacy-franchise') { const fr = legacyFranchiseById(id); return fr ? team(fr, fr.primary, 'corner') : null; }
  if (kind === 'player') { const p = playerById(id); if (!p) return null; const [a, b] = two(p.name); return { a, b, tone: `var(--fr-${p.franchise_id})`, view: 'eye', own: true }; }
  if (kind === 'rivalry') { const r = rivalryById(id); if (!r) return null; return { a: franchiseById(r.a).short, b: franchiseById(r.b).short, tone: `var(--fr-${r.a})`, view: 'net', own: true }; }
  if (kind === 'match') { const f = FIXTURES.find((x) => x.id === id); return f ? { a: franchiseById(f.home).short || franchiseById(f.home).name, b: franchiseById(f.away).short || franchiseById(f.away).name, tone: `var(--fr-${f.home})`, view: 'net', own: true } : { a: 'Match', b: 'Centre', tone: '#c81e3a', view: 'net', own: true }; }
  return null;
}

// What to open next from the foot of each page. Cart, registration and privacy have none, so nothing pulls you away there.
const NEXT = { '/live': '/standings', '/standings': '/rankings', '/rankings': '/players', '/players': '/franchises', '/franchises': '/leagues', '/leagues': '/hall-of-fame', '/hall-of-fame': '/dynasty', '/dynasty': '/rivalries', '/rivalries': '/draft', '/draft': '/all-time-rankings', '/all-time-rankings': '/live', '/news': '/wrap-2026', '/wrap-2026': '/360-super-cup', '/360-super-cup': '/kruger-cup-2026', '/kruger-cup-2026': '/gallery', '/gallery': '/tv', '/tv': '/fan-zone', '/fan-zone': '/community', '/community': '/news', '/shop': '/franchises', '/sponsors': '/shop', '/predictor': '/live', '/sports-hub': '/live' };
const KIND = { franchise: '/franchises', 'ladies-franchise': '/franchises', 'legacy-franchise': '/franchises', player: '/players', rivalry: '/rivalries', match: '/live' };
export function nextFor(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const to = NEXT[path] || KIND[path.split('/')[1]];
  return to && to !== path ? { to, ...heroFor(to) } : null;
}
