// Page titles and share-preview text per route.
// Used by the app (browser tab title) and by vite.config.js, which writes a
// static HTML file per route so deep links return 200 and WhatsApp/Google
// previews show the right title, description and image.

export const SITE_URL = 'https://www.lowveldpadel.co.za';
export const SITE_NAME = 'Lowveld Padel';

export const DEFAULT_META = {
  title: 'Lowveld Padel | Padel league in Mbombela: live scores and standings',
  description: "Live scores, standings, player stats and franchise news from Mbombela's premier padel league.",
  image: '/ladies-champions-2026.webp',
};

export const ROUTE_META = {
  '/': DEFAULT_META,
  '/register': {
    title: "Register for Men's Franchise League Season 4 | Lowveld Padel",
    description: "Season 4 registration is open. Join the player pool for the draft: Men's Franchise League, Mbombela, planned for February/March 2027.",
  },
  '/live': { title: 'Match Centre | Lowveld Padel', description: 'Live scores and latest results from Lowveld Padel leagues and cups.' },
  '/leagues': { title: 'Leagues | Lowveld Padel', description: "Standings, fixtures and results for the Men's Franchise League, Ladies Franchise League and LP Legacy League." },
  '/standings': { title: 'Standings | Lowveld Padel', description: 'Current league standings across Lowveld Padel competitions.' },
  '/rankings': { title: 'Rankings | Lowveld Padel', description: 'LP Rating player rankings for Lowveld Padel.' },
  '/players': { title: 'Players | Lowveld Padel', description: 'Player profiles, ratings and match records.' },
  '/franchises': { title: 'Franchises | Lowveld Padel', description: 'Every Lowveld Padel franchise, squad and season record.' },
  '/gallery': { title: 'Photo Gallery | Lowveld Padel', description: 'Photos from Lowveld Padel finals nights and events.' },
  '/wrap-2026': { title: '2026 Wrap | Lowveld Padel', description: 'The 2026 champions: Desert Falcons and Backhand Blossoms win their first titles, Kruger Cup, Legacy League and Daisy Cup winners.' },
  '/kruger-cup-2026': { title: 'Kruger Cup 2026 | Lowveld Padel', description: 'Winners, standout pairs and highlights from the Kruger Cup, 10 October 2026 at Padel 24.' },
  '/360-super-cup': { title: '360 Super Cup | Lowveld Padel', description: 'Lowveld finished third nationally at the 360 Super Cup: 20 matches, 10 wins, 28 points.' },
  '/news': { title: 'News | Lowveld Padel', description: 'News from Lowveld Padel leagues, franchises and events.' },
  '/sponsors': { title: 'Sponsors | Lowveld Padel', description: 'The partners behind Lowveld Padel.' },
  '/shop': { title: 'Shop | Lowveld Padel', description: 'LP apparel and padel gear.' },
  '/cart': { title: 'Cart | Lowveld Padel', description: DEFAULT_META.description, noindex: true },
  '/tv': { title: 'Lowveld TV | Lowveld Padel', description: 'Videos and highlights from Lowveld Padel.' },
  '/rivalries': { title: 'Rivalries | Lowveld Padel', description: 'The biggest head-to-head rivalries in Lowveld Padel.' },
  '/hall-of-fame': { title: 'Hall of Fame | Lowveld Padel', description: 'Champions and record holders of Lowveld Padel.' },
  '/draft': { title: 'Draft History | Lowveld Padel', description: 'Every Lowveld Padel draft and auction.' },
  '/dynasty': { title: 'Dynasty Tracker | Lowveld Padel', description: 'Franchise dynasties across Lowveld Padel seasons.' },
  '/fan-zone': { title: 'Fan Zone | Lowveld Padel', description: 'Vote for Player of the Week, make predictions and back your franchise.' },
  '/predictor': { title: 'Match Predictor | Lowveld Padel', description: 'Pick the winners of upcoming Lowveld Padel matches.' },
  '/community': { title: 'Community | Lowveld Padel', description: 'Join the Lowveld Padel WhatsApp groups for results, fixtures and match-day news.' },
  '/sports-hub': { title: 'Sports Hub | Lowveld Padel', description: 'Big fixtures beyond the Lowveld: rugby, F1, football and tennis at a glance.' },
  '/all-time-rankings': { title: 'All-Time Rankings | Lowveld Padel', description: 'All-time player rankings across Lowveld Padel seasons.' },
  '/more': { title: 'More | Lowveld Padel', description: DEFAULT_META.description, noindex: true },
  '/privacy': { title: 'Privacy & POPIA | Lowveld Padel', description: 'How Lowveld Padel handles personal information under POPIA.' },
};

export function metaForPath(pathname) {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return { ...DEFAULT_META, ...(ROUTE_META[clean] || {}) };
}
