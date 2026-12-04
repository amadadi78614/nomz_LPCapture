import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, writeFileSync } from 'fs';
import { KRUGER_CUP_2026 } from './src/config/events.js';
import { ROUTE_META, DEFAULT_META, SITE_URL, SITE_NAME } from './src/config/routeMeta.js';

const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Pages listed in the crawlable fallback and in every page's link block.
const KEY_LINKS = [
  ['/live', 'Match Centre'], ['/leagues', 'Leagues'], ['/players', 'Players'],
  ['/all-time-rankings', 'All-Time Rankings'], ['/360-super-cup', '360 Super Cup'],
  ['/news', 'News'], ['/register', 'Registration Centre'], ['/shop', 'Shop'], ['/play/', 'PlayPadel game'],
];

const ORG_LD = {
  '@context': 'https://schema.org',
  '@type': 'SportsOrganization',
  name: SITE_NAME,
  url: SITE_URL + '/',
  logo: SITE_URL + '/brand/lp-mark.png',
  sport: 'Padel',
  email: 'admin@lowveldpadel.co.za',
  address: { '@type': 'PostalAddress', addressLocality: 'Mbombela', addressRegion: 'Mpumalanga', addressCountry: 'ZA' },
};

const EVENT_LD = {
  '/kruger-cup-2026': {
    '@context': 'https://schema.org',
    '@type': 'SportsEvent',
    name: KRUGER_CUP_2026.name,
    sport: 'Padel',
    startDate: KRUGER_CUP_2026.start,
    endDate: KRUGER_CUP_2026.end,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: 'Padel 24', address: { '@type': 'PostalAddress', addressLocality: 'Nelspruit', addressRegion: 'Mpumalanga', addressCountry: 'ZA' } },
    organizer: { '@type': 'SportsOrganization', name: SITE_NAME, url: SITE_URL + '/' },
  },
};

const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// Readable text inside #root so search engines and link previews see real
// content before the app loads. React replaces it on start-up.
function renderFallback(meta) {
  const heading = meta.title.replace(/\s*\|\s*Lowveld Padel$/, '').replace(/ — Live$/, '');
  const links = KEY_LINKS.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join('');
  return `<div id="root"><main style="max-width:760px;margin:40px auto;padding:0 18px;font-family:system-ui,sans-serif;color:#e8ecf4;line-height:1.6"><h1>${esc(heading)}</h1><p>${esc(meta.description)}</p><nav aria-label="Lowveld Padel"><ul>${links}</ul></nav></main></div>`;
}

// Put a route's title, description and share tags into the built HTML.
function renderHead(html, meta, path) {
  const m = { ...DEFAULT_META, ...meta };
  const url = SITE_URL + (path === '/' ? '/' : path);
  const image = m.image.startsWith('http') ? m.image : SITE_URL + m.image;
  const tags = [
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(m.noindex ? ['<meta name="robots" content="noindex" />'] : []),
    jsonLd(ORG_LD),
    ...(EVENT_LD[path] ? [jsonLd(EVENT_LD[path])] : []),
  ].join('\n    ');
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(m.description)}" />`)
    .replace('</head>', `    ${tags}\n  </head>`)
    .replace('<div id="root"></div>', renderFallback(m));
}

// sitemap.xml and robots.txt, built from the same route list.
function writeSeoFiles() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.entries(ROUTE_META)
    .filter(([, meta]) => !meta.noindex)
    .map(([path]) => `  <url><loc>${SITE_URL}${path === '/' ? '/' : path}</loc><lastmod>${today}</lastmod><changefreq>${path === '/' || path === '/live' ? 'daily' : 'weekly'}</changefreq><priority>${path === '/' ? '1.0' : '0.7'}</priority></url>`);
  urls.push(`  <url><loc>${SITE_URL}/play/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>`);
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  writeFileSync('dist/robots.txt', [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /captain',
    'Disallow: /commissioner',
    'Disallow: /sponsor-analytics',
    'Disallow: /cart',
    'Disallow: /kruger-cup/admin.html',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n'));
}

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    {
      // GitHub Pages: write one HTML file per known route (e.g. dist/register.html)
      // so deep links return 200 with the right title and share preview.
      // 404.html stays as the SPA fallback for dynamic routes (/player/:id etc.).
      name: 'route-pages',
      closeBundle() {
        const shell = readFileSync('dist/index.html', 'utf8');
        for (const [path, meta] of Object.entries(ROUTE_META)) {
          const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
          writeFileSync(file, renderHead(shell, meta, path));
        }
        writeFileSync('dist/404.html', renderHead(shell, { ...DEFAULT_META, noindex: true }, '/'));
        writeSeoFiles();
      },
    },
  ],
  build: { outDir: 'dist', sourcemap: false },
});
