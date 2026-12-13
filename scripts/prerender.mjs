import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_ENTRY = path.join(ROOT_DIR, 'dist-ssr', 'entry-server.js');

function normalizeBasePath(rawBase) {
  if (!rawBase || rawBase.trim() === '' || rawBase.trim() === '/') {
    return '/';
  }
  const trimmed = rawBase.trim().replace(/^\/+|\/+$/g, '');
  return `/${trimmed}/`;
}

function normalizeSiteOrigin(rawUrl) {
  if (!rawUrl || rawUrl.trim() === '') {
    return '';
  }
  return rawUrl.trim().replace(/\/+$/, '');
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildOgSvg({ name, roleLine, location }) {
  const safeName = escapeHtml(name);
  const safeRole = escapeHtml(roleLine);
  const safeLocation = escapeHtml(location);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <defs>
    <linearGradient id="ogBg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#fafbff" />
      <stop offset="65%" stop-color="#eef1ff" />
      <stop offset="100%" stop-color="#c2c4ff" />
    </linearGradient>
    <linearGradient id="ogBadge" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#004aff" />
      <stop offset="100%" stop-color="#556dff" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ogBg)" />
  <circle cx="1010" cy="190" r="210" fill="#a8afff" fill-opacity="0.28" />
  <circle cx="1010" cy="190" r="145" stroke="#556dff" stroke-opacity="0.32" stroke-width="2" stroke-dasharray="8 10" />
  <rect x="88" y="88" width="92" height="92" rx="24" fill="url(#ogBadge)" />
  <text x="134" y="147" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="38">GG</text>
  <text x="88" y="295" fill="#141824" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="76">${safeName}</text>
  <text x="88" y="372" fill="#004aff" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="44">${safeRole}</text>
  <text x="88" y="445" fill="#4a536b" font-family="Segoe UI, Arial, sans-serif" font-weight="500" font-size="30">React Native · React.js · Angular · Node.js · MongoDB</text>
  <rect x="88" y="492" width="380" height="52" rx="26" fill="#ffffff" fill-opacity="0.9" />
  <text x="118" y="527" fill="#141824" font-family="Segoe UI, Arial, sans-serif" font-weight="600" font-size="24">${safeLocation}</text>
</svg>`;
}

function renderPngFromSvg(svgString, width) {
  const resvg = new Resvg(svgString, {
    fitTo: {
      mode: 'width',
      value: width,
    },
    font: {
      loadSystemFonts: true,
    },
  });
  return resvg.render().asPng();
}

function buildSeoHead({ metadata, siteOrigin, basePath }) {
  const canonicalUrl = siteOrigin ? `${siteOrigin}${basePath}` : '';
  const ogImageUrl = siteOrigin
    ? `${siteOrigin}${basePath}og-image.png`
    : `${basePath}og-image.png`;

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: metadata.name,
    jobTitle: metadata.roleLine,
    description: metadata.description,
    ...(canonicalUrl ? { url: canonicalUrl } : {}),
    ...(metadata.email ? { email: `mailto:${metadata.email}` } : {}),
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'AE',
    },
    sameAs: metadata.sameAs,
    knowsAbout: metadata.skills,
  };

  const lines = [
    canonicalUrl ? `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
    canonicalUrl ? `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />` : '',
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<script type="application/ld+json">${JSON.stringify(personSchema)}</script>`,
  ];

  return lines.filter(Boolean).join('\n    ');
}

async function run() {
  const siteOrigin = normalizeSiteOrigin(process.env.VITE_SITE_URL);
  const basePath = normalizeBasePath(process.env.VITE_BASE_PATH);

  const ssrModule = await import(pathToFileURL(SSR_ENTRY).href);
  const appHtml = ssrModule.render();
  const metadata = ssrModule.getSeoMetadata();

  const templatePath = path.join(DIST_DIR, 'index.html');
  const templateHtml = await fs.readFile(templatePath, 'utf-8');

  const seoHead = buildSeoHead({ metadata, siteOrigin, basePath });
  const finalHtml = templateHtml
    .replace('<!--seo-head-->', seoHead)
    .replace('<!--ssr-outlet-->', appHtml);

  await fs.writeFile(templatePath, finalHtml, 'utf-8');

  // Generate PNG favicons and Open Graph image from SVG
  const faviconSvg = await fs.readFile(path.join(ROOT_DIR, 'public', 'favicon.svg'), 'utf-8');
  await fs.writeFile(path.join(DIST_DIR, 'favicon-32x32.png'), renderPngFromSvg(faviconSvg, 32));
  await fs.writeFile(
    path.join(DIST_DIR, 'apple-touch-icon.png'),
    renderPngFromSvg(faviconSvg, 180),
  );
  await fs.writeFile(
    path.join(DIST_DIR, 'og-image.png'),
    renderPngFromSvg(buildOgSvg(metadata), 1200),
  );

  // Generate robots.txt and sitemap.xml
  const canonicalUrl = siteOrigin ? `${siteOrigin}${basePath}` : '';
  const robotsLines = ['User-agent: *', 'Allow: /'];
  if (canonicalUrl) {
    robotsLines.push(`Sitemap: ${canonicalUrl}sitemap.xml`);
  }
  await fs.writeFile(path.join(DIST_DIR, 'robots.txt'), `${robotsLines.join('\n')}\n`, 'utf-8');

  const today = new Date().toISOString().slice(0, 10);
  const sitemapXml = canonicalUrl
    ? `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${escapeHtml(canonicalUrl)}</loc>
    <lastmod>${today}</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
`
    : `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Set VITE_SITE_URL at build time to emit absolute canonical URLs -->
</urlset>
`;
  await fs.writeFile(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
}

run();
