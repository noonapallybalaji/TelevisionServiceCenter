/**
 * Static site generation: renders every route to real HTML at its exact public URL,
 * then writes sitemap.xml and robots.txt. Runs after the client + SSR builds.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, '.ssr', 'entry-server.js');

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, routes, sitemapEntries, absoluteUrl } = await import(pathToFileURL(ssrEntry).href);

/** Maps a route to the output files that serve it. */
function outputsFor(route) {
  if (route === '/') return ['index.html'];
  if (route === '/404') return ['404.html'];
  if (route.endsWith('.html')) return [route.slice(1)];
  // Extension-less routes (e.g. /book-service): folder index + .html for hosts with clean URLs.
  return [`${route.slice(1)}/index.html`, `${route.slice(1)}.html`];
}

let count = 0;
for (const route of routes) {
  const { html, head } = render(route === '/404' ? '/__not-found__' : route);
  const page = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
  if (page.includes('<!--app-html-->') || !html) throw new Error(`Render failed for ${route}`);
  for (const out of outputsFor(route)) {
    const file = path.join(dist, out);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, page);
    count++;
    console.log(`  ✓ ${route.padEnd(28)} → dist/${out}`);
  }
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority.toFixed(1)}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`);

fs.rmSync(path.join(root, '.ssr'), { recursive: true, force: true });
console.log(`\nPrerendered ${count} HTML files, sitemap.xml (${sitemapEntries.length} URLs) and robots.txt.`);
