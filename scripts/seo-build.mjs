/**
 * Post-build SEO pre-renderer for J.N.V. Public School, Charthari.
 * Generates route-specific HTML files under dist/<route>/index.html with unique
 * titles, descriptions, canonicals, Open Graph, Twitter cards, JSON-LD @graph
 * and <noscript> semantic fallbacks, plus production sitemap.xml and 404.html.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PAGE_SEO,
  NOT_FOUND_SEO,
  SITE_URL,
  getCanonicalUrl,
  toAbsoluteSiteUrl,
} from '../src/seo/seoConfig.js';
import { buildPageSchemaGraph } from '../src/seo/schemaBuilder.js';
import { SCHOOL_INFO } from '../src/data/schoolInfo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceOrInsertHeadTag(html, regex, replacement) {
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n  </head>`);
}

function buildNoscriptFallback(pageSeo) {
  const navLinks = Object.values(PAGE_SEO)
    .map(
      (entry) =>
        `<li><a href="${escapeHtml(entry.route)}">${escapeHtml(entry.pageName)}</a></li>`
    )
    .join('');

  return `<noscript>
      <main>
        <h1>${escapeHtml(pageSeo.title)}</h1>
        <p>${escapeHtml(pageSeo.description)}</p>
        <p>${escapeHtml(SCHOOL_INFO.brandName)} (${escapeHtml(SCHOOL_INFO.fullName)}), ${escapeHtml(SCHOOL_INFO.contact.address)} | Phone: ${escapeHtml(SCHOOL_INFO.contact.phone)}, ${escapeHtml(SCHOOL_INFO.contact.secondaryPhone)} | Email: ${escapeHtml(SCHOOL_INFO.contact.email)} | UDISE+: ${escapeHtml(SCHOOL_INFO.udiseCode)}</p>
        <nav aria-label="Primary"><ul>${navLinks}</ul></nav>
      </main>
    </noscript>`;
}

function renderRouteHtml(template, routeConfig) {
  const canonicalUrl = getCanonicalUrl(routeConfig.route);
  const ogImageUrl = toAbsoluteSiteUrl(routeConfig.ogImage);
  const schema = buildPageSchemaGraph({
    ...routeConfig,
    isNotFound: routeConfig.route === '/404',
    canonicalUrl,
    ogImageUrl,
  });

  let html = template;
  html = replaceOrInsertHeadTag(
    html,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(routeConfig.title)}</title>`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${escapeHtml(routeConfig.description)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+name="robots"[^>]*>/i,
    `<meta name="robots" content="${escapeHtml(routeConfig.robots)}" />`
  );
  if (routeConfig.route !== '/404') {
    html = replaceOrInsertHeadTag(
      html,
      /<link\s+rel="canonical"[^>]*>/i,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
    );
  } else {
    html = html.replace(/<link\s+rel="canonical"[^>]*>\s*/i, '');
  }

  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+property="og:url"[^>]*>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${escapeHtml(routeConfig.title)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${escapeHtml(routeConfig.description)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+property="og:image"[^>]*>/i,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+property="og:image:alt"[^>]*>/i,
    `<meta property="og:image:alt" content="${escapeHtml(routeConfig.ogImageAlt)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+name="twitter:title"[^>]*>/i,
    `<meta name="twitter:title" content="${escapeHtml(routeConfig.title)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${escapeHtml(routeConfig.description)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<meta\s+name="twitter:image"[^>]*>/i,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`
  );
  html = replaceOrInsertHeadTag(
    html,
    /<script\s+id="seo-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="seo-jsonld" type="application/ld+json">${JSON.stringify(schema)}</script>`
  );

  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${buildNoscriptFallback(routeConfig)}</div>`
  );

  return html;
}

function generateSitemapXml() {
  const urlEntries = Object.values(PAGE_SEO)
    .map((entry) => {
      const loc = getCanonicalUrl(entry.route);
      const imageLoc = toAbsoluteSiteUrl(entry.ogImage);
      return `  <url>
    <loc>${escapeHtml(loc)}</loc>
    <changefreq>${escapeHtml(entry.changefreq)}</changefreq>
    <priority>${escapeHtml(entry.priority)}</priority>
    <image:image>
      <image:loc>${escapeHtml(imageLoc)}</image:loc>
      <image:title>${escapeHtml(entry.ogImageAlt)}</image:title>
    </image:image>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries}
</urlset>
`;
}

function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Built index.html not found at ${TEMPLATE_PATH}`);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');

  for (const routeConfig of Object.values(PAGE_SEO)) {
    const rendered = renderRouteHtml(template, routeConfig);
    if (routeConfig.route === '/') {
      fs.writeFileSync(TEMPLATE_PATH, rendered, 'utf8');
    } else {
      const routeDir = path.join(DIST_DIR, routeConfig.route.replace(/^\/+/, ''));
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), rendered, 'utf8');
    }
  }

  const basePath = process.env.VITE_BASE_PATH || '/';
  if (basePath === '/') {
    const notFoundHtml = renderRouteHtml(template, NOT_FOUND_SEO);
    fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');
  }

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), generateSitemapXml(), 'utf8');
  fs.writeFileSync(
    path.join(DIST_DIR, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
    'utf8'
  );

  console.log(
    `[seo-build] Generated ${Object.keys(PAGE_SEO).length} pre-rendered route HTML files and sitemap.xml.`
  );
}

main();
