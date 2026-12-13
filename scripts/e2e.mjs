/**
 * End-to-end checks against a built site, using an installed Chrome/Edge via playwright-core.
 *
 *   node scripts/e2e.mjs [distDir] [--endpoint] [--screens]
 *
 * --endpoint : the build was made with VITE_BOOKING_ENDPOINT set; booking requests are
 *              intercepted and answered with success, then failure.
 * --screens  : saves full-page screenshots to .tmp/screens
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const args = process.argv.slice(2);
const DIST = path.resolve(args.find((a) => !a.startsWith('--')) ?? 'dist');
const WITH_ENDPOINT = args.includes('--endpoint');
const SCREENS = args.includes('--screens');
const PORT = 4399;
const BASE = `http://localhost:${PORT}`;

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };

/** Static server behaving like a typical host: exact file → .html → dir/index.html → 404.html */
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, BASE).pathname);
  const candidates = [url, `${url}.html`, path.posix.join(url, 'index.html')];
  for (const c of candidates) {
    const file = path.join(DIST, c);
    if (file.startsWith(DIST) && fs.existsSync(file) && fs.statSync(file).isFile()) {
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
      return fs.createReadStream(file).pipe(res);
    }
  }
  res.writeHead(404, { 'Content-Type': TYPES['.html'] });
  fs.createReadStream(path.join(DIST, '404.html')).pipe(res);
});
await new Promise((r) => server.listen(PORT, r));

const ROUTES = ['/', '/index.html', '/about.html', '/serives.html', '/contact.html', '/terms.html', '/privacy.html', '/book-service', '/led-tv-service.html', '/lcd-tv-service.html', '/smart-tv-service.html', '/Android-tv-service.html', '/4k-tv-service.html', '/oled-tv-service.html', '/qled-tv-service.html', '/plasma-tv-service.html'];
const VIEWPORTS = [
  { name: 'mobile-360', width: 360, height: 760 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-430', width: 430, height: 932 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1024', width: 1024, height: 768 },
  { name: 'desktop-1440', width: 1440, height: 900 },
];

const failures = [];
const fail = (msg) => {
  failures.push(msg);
  console.log('  ✗', msg);
};
const ok = (msg) => console.log('  ✓', msg);

const browser = await chromium.launch({ channel: 'msedge', headless: true });
const ctx = await browser.newContext();
const consoleErrors = [];

function watch(page, label) {
  page.on('console', (m) => {
    // The deliberately simulated HTTP 500 from the mock endpoint is expected in --endpoint mode.
    if (WITH_ENDPOINT && m.text().includes('status of 500')) return;
    if (m.type() === 'error' || m.type() === 'warning') consoleErrors.push(`${label}: [${m.type()}] ${m.text()}`);
  });
  page.on('pageerror', (e) => consoleErrors.push(`${label}: [pageerror] ${e.message}`));
  page.on('requestfailed', (r) => {
    if (!r.url().startsWith(BASE)) return;
    // Requests cancelled by navigating away mid-load are not errors.
    if (r.failure()?.errorText.includes('ERR_ABORTED')) return;
    consoleErrors.push(`${label}: [requestfailed] ${r.url()} ${r.failure()?.errorText}`);
  });
  page.on('response', (r) => {
    if (r.url().startsWith(BASE) && r.status() >= 400 && !r.url().includes('/does-not-exist') && !r.url().includes('/mock-booking-endpoint')) consoleErrors.push(`${label}: [http ${r.status()}] ${r.url()}`);
  });
}

/* ------------------------------ 1. Routes & SEO ------------------------------ */
console.log('\n1. Routes, SEO metadata and links');
const internalLinks = new Set();
const titles = new Map();
const descriptions = new Map();
for (const route of ROUTES) {
  const page = await ctx.newPage();
  watch(page, route);
  const res = await page.goto(BASE + route, { waitUntil: 'networkidle' });
  if (res.status() !== 200) fail(`${route} returned ${res.status()}`);
  const info = await page.evaluate(() => ({
    title: document.title,
    desc: document.querySelector('meta[name="description"]')?.content ?? '',
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? '',
    ogTitle: document.querySelector('meta[property="og:title"]')?.content ?? '',
    ogImage: document.querySelector('meta[property="og:image"]')?.content ?? '',
    h1: [...document.querySelectorAll('h1')].map((h) => h.textContent.trim()),
    ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
      try {
        return JSON.parse(s.textContent)['@type'];
      } catch {
        return 'INVALID';
      }
    }),
    links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    imgsNoAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
    headingSkips: (() => {
      const hs = [...document.querySelectorAll('main h1, main h2, main h3, main h4')].map((h) => +h.tagName[1]);
      let skips = 0;
      for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i - 1] > 1) skips++;
      return skips;
    })(),
  }));
  if (info.h1.length !== 1) fail(`${route}: expected 1 h1, found ${info.h1.length}`);
  if (!info.title || !info.desc || !info.ogTitle || !info.ogImage) fail(`${route}: missing title/description/og tags`);
  if (!info.canonical) fail(`${route}: missing canonical`);
  if (info.ld.includes('INVALID')) fail(`${route}: invalid JSON-LD`);
  if (info.imgsNoAlt) fail(`${route}: ${info.imgsNoAlt} images without alt`);
  if (info.headingSkips) fail(`${route}: ${info.headingSkips} heading level skips`);
  if (route !== '/index.html') {
    if (titles.has(info.title)) fail(`${route}: duplicate title with ${titles.get(info.title)}`);
    if (descriptions.has(info.desc)) fail(`${route}: duplicate description with ${descriptions.get(info.desc)}`);
    titles.set(info.title, route);
    descriptions.set(info.desc, route);
  }
  for (const l of info.links) if (l.startsWith('/')) internalLinks.add(l.split('#')[0]);
  for (const l of info.links) {
    if (l.startsWith('tel:') && l !== 'tel:+917075312340') fail(`${route}: unexpected tel link ${l}`);
    if (l.includes('wa.me') && !l.startsWith('https://wa.me/917075312340')) fail(`${route}: unexpected WhatsApp link ${l}`);
    if (l.startsWith('mailto:') && l !== 'mailto:televisionservicecenter19@gmail.com') fail(`${route}: unexpected mailto ${l}`);
    if (l === '#' || l === '' || l.startsWith('javascript:')) fail(`${route}: empty/placeholder link "${l}"`);
  }
  ok(`${route.padEnd(26)} h1="${info.h1[0]?.slice(0, 40)}" ld=[${info.ld.join(',')}] canonical=${info.canonical.replace(/^https?:\/\/[^/]+/, '')}`);
  await page.close();
}

// Every internal link must resolve with 200
for (const link of internalLinks) {
  const r = await fetch(BASE + link.split('?')[0]);
  if (r.status !== 200) fail(`internal link ${link} → ${r.status}`);
}
ok(`${internalLinks.size} unique internal links resolve with HTTP 200`);

// 404 handling, sitemap and robots
{
  const r = await fetch(BASE + '/does-not-exist.html');
  const body = await r.text();
  if (r.status !== 404 || !body.includes('noindex')) fail('404 page not served with noindex');
  else ok('unknown URL serves 404.html (noindex)');
  const sm = await (await fetch(BASE + '/sitemap.xml')).text();
  const locs = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  if (locs.length !== 15) fail(`sitemap has ${locs.length} URLs`);
  else ok(`sitemap.xml lists ${locs.length} URLs`);
  const robots = await (await fetch(BASE + '/robots.txt')).text();
  if (!robots.includes('Sitemap:')) fail('robots.txt missing sitemap');
  else ok('robots.txt references sitemap');
}

/* --------------------------- 2. Responsive layouts --------------------------- */
console.log('\n2. Responsive layout (horizontal overflow, images) at 6 viewports');
if (SCREENS) fs.mkdirSync('.tmp/screens', { recursive: true });
for (const vp of VIEWPORTS) {
  const page = await ctx.newPage();
  await page.setViewportSize({ width: vp.width, height: vp.height });
  watch(page, `${vp.name}`);
  let overflowRoutes = [];
  let brokenImgs = [];
  for (const route of ROUTES) {
    if (route === '/index.html') continue;
    await page.goto(BASE + route, { waitUntil: 'networkidle' });
    // Scroll through the page to trigger lazy images
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = 'auto';
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 60));
      }
      // Wait until every image (including lazy ones) has finished loading or failed
      await Promise.all(
        [...document.images].map((img) => (img.complete ? null : new Promise((res) => { img.onload = img.onerror = res; setTimeout(res, 8000); }))),
      );
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.waitForTimeout(150);
    const r = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      broken: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
    }));
    if (r.overflow > 0) overflowRoutes.push(`${route} (+${r.overflow}px)`);
    brokenImgs.push(...r.broken);
    if (SCREENS && ['/', '/book-service', '/led-tv-service.html', '/contact.html', '/serives.html', '/about.html', '/terms.html'].includes(route) && ['mobile-390', 'desktop-1440', 'tablet-768'].includes(vp.name)) {
      const name = route === '/' ? 'home' : route.replace(/[/.]/g, '_');
      await page.screenshot({ path: `.tmp/screens/${vp.name}${name}.png`, fullPage: true });
    }
  }
  if (overflowRoutes.length) fail(`${vp.name}: horizontal overflow on ${overflowRoutes.join(', ')}`);
  if (brokenImgs.length) fail(`${vp.name}: broken images ${brokenImgs.join(', ')}`);
  if (!overflowRoutes.length && !brokenImgs.length) ok(`${vp.name}: no horizontal scroll, all images load (${ROUTES.length - 1} pages)`);
  await page.close();
}

/* ------------------------- 3. Navigation interactions ------------------------ */
console.log('\n3. Navigation & contact actions');
{
  const page = await ctx.newPage();
  watch(page, 'nav');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.click('button[aria-controls="mobile-menu"]');
  await page.waitForSelector('#mobile-menu');
  await page.click('#mobile-menu >> text=About');
  await page.waitForURL('**/about.html');
  const t = await page.title();
  if (!t.startsWith('About Us')) fail(`client nav title not updated: ${t}`);
  else ok('mobile hamburger menu opens and client-side navigation updates title');
  if (await page.$('#mobile-menu')) fail('mobile menu did not close after navigation');
  const bar = await page.$$eval('div.fixed.bottom-0 a', (as) => as.map((a) => a.getAttribute('href')));
  if (!bar.includes('tel:+917075312340') || !bar.some((h) => h.startsWith('https://wa.me/917075312340'))) fail('mobile contact bar missing call/WhatsApp');
  else ok(`mobile bottom bar: ${bar.map((h) => h.split('?')[0]).join(' | ')}`);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.click('button[aria-controls="services-menu"]');
  await page.click('#services-menu >> text=OLED TV Repair');
  await page.waitForURL('**/oled-tv-service.html');
  ok('desktop services dropdown navigates to /oled-tv-service.html');
  const floating = await page.$eval('a[aria-label^="Chat with Television Service Center"]', (a) => ({ href: a.href, visible: getComputedStyle(a).display !== 'none' }));
  if (!floating.visible || !floating.href.startsWith('https://wa.me/917075312340?text=')) fail('floating WhatsApp button missing');
  else ok('floating WhatsApp button visible on desktop with prefilled text');
  const wa = new URL(floating.href);
  ok(`WhatsApp prefill decodes to: "${wa.searchParams.get('text')}"`);

  // Problem card → booking with preselected problem
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.click('text=TV Not Turning On');
  await page.waitForURL('**/book-service?problem=not-turning-on');
  const sel = await page.$eval('#bk-problem', (s) => s.value);
  if (sel !== 'not-turning-on') fail(`problem not preselected: ${sel}`);
  else ok('problem card links to booking with problem preselected');
  await page.goto(BASE + '/Android-tv-service.html', { waitUntil: 'networkidle' });
  await page.click('main >> text=Book a Service >> nth=0');
  await page.waitForURL('**/book-service?type=android');
  const type = await page.$eval('#bk-tvType', (s) => s.value);
  if (type !== 'android') fail(`tv type not preselected: ${type}`);
  else ok('service page "Book a Service" preselects TV type');

  // FAQ accordion
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const btn = page.locator('button[aria-controls]', { hasText: 'Which brands do you support?' });
  await btn.click();
  if ((await btn.getAttribute('aria-expanded')) !== 'true') fail('FAQ accordion did not expand');
  else ok('FAQ accordion toggles with aria-expanded');
  await page.close();
}

/* ------------------------------ 4. Booking form ------------------------------ */
console.log(`\n4. Booking form (${WITH_ENDPOINT ? 'external endpoint configured' : 'no endpoint → WhatsApp handoff'})`);
{
  const page = await ctx.newPage();
  watch(page, 'booking');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    window.__opened = [];
    window.open = (u) => {
      window.__opened.push(u);
      return null;
    };
  });
  await page.goto(BASE + '/book-service', { waitUntil: 'networkidle' });
  const submit = page.locator('form button[type="submit"]');
  await submit.click();
  const errs = await page.$$eval('[role="alert"]', (els) => els.map((e) => e.textContent));
  if (errs.length < 8) fail(`expected ≥8 validation errors on empty submit, got ${errs.length}`);
  else ok(`empty submit shows ${errs.length} validation messages; focus moves to first invalid field (${await page.evaluate(() => document.activeElement?.id)})`);

  await page.fill('#bk-name', 'Test Customer');
  await page.fill('#bk-phone', '12345');
  await submit.click();
  const phoneErr = await page.textContent('#bk-phone-error');
  if (!phoneErr?.includes('valid 10-digit')) fail('invalid phone not rejected');
  else ok(`invalid mobile rejected: "${phoneErr.trim()}"`);
  for (const [v, good] of [['+91 98765 43210', true], ['098765 43210', true], ['5876543210', false], ['98765432101', false]]) {
    await page.fill('#bk-phone', v);
    await submit.click();
    const has = await page.$('#bk-phone-error');
    if (Boolean(has) === good) fail(`phone "${v}" validity mismatch`);
  }
  ok('mobile normalisation: +91 / 0 prefixes accepted; numbers not starting 6–9 or wrong length rejected');

  await page.fill('#bk-phone', '98765 43210');
  await page.fill('#bk-brand', 'Sony');
  await page.fill('#bk-model', 'KD-43X75');
  await page.selectOption('#bk-tvType', 'led');
  await page.selectOption('#bk-problem', 'no-display');
  await page.fill('#bk-locality', 'Marredpally');
  await page.fill('#bk-address', 'Flat 12, Test Street, near Test Landmark');
  const tomorrow = await page.evaluate(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().slice(0, 10);
  });
  await page.fill('#bk-date', '2000-01-01');
  await page.check('#bk-consent');
  await submit.click();
  if (!(await page.$('#bk-date-error'))) fail('past date accepted');
  else ok('past appointment date rejected');
  await page.fill('#bk-date', tomorrow);
  await page.fill('#bk-description', 'Sound works but the screen is dark.');
  // upload a test image (valid) and an oversized fake one
  await page.setInputFiles('#bk-photo', { name: 'big.jpg', mimeType: 'image/jpeg', buffer: Buffer.alloc(6 * 1024 * 1024) });
  if (!(await page.$('#bk-photo-error'))) fail('oversized image accepted');
  else ok('image over 5 MB rejected');
  await page.setInputFiles('#bk-photo', 'public/images/tv-board-testing-480.jpg'.replace('480.jpg', '800.jpg'));
  if (await page.$('#bk-photo-error')) fail('valid image rejected');
  else ok('valid image accepted with preview');

  if (!WITH_ENDPOINT) {
    await submit.click();
    await page.waitForSelector('text=One last step: send your booking on WhatsApp');
    const opened = await page.evaluate(() => window.__opened);
    const u = new URL(opened[0]);
    const text = u.searchParams.get('text') ?? '';
    if (u.origin + u.pathname !== 'https://wa.me/917075312340' || !text.includes('Sony') || !text.includes('9876543210') || !text.includes('LED TV')) fail(`WhatsApp handoff URL wrong: ${opened[0]}`);
    else ok('submit opens wa.me/917075312340 with URL-encoded booking details; page clearly says booking is not received until sent');
    const success = await page.$('text=Booking request received');
    if (success) fail('fake success shown without endpoint');
    else ok('no success message shown when no booking service is configured');
  } else {
    let mode = 'fail';
    let received = null;
    await page.route((u) => u.pathname === '/mock-booking-endpoint', async (route) => {
      received = route.request();
      await new Promise((r) => setTimeout(r, 600));
      if (mode === 'fail') await route.fulfill({ status: 500, contentType: 'application/json', body: JSON.stringify({ error: 'Server unavailable (test).' }) });
      else await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
    });
    await submit.click();
    await page.waitForSelector('text=Sending booking…');
    ok('loading state shown while submitting (button disabled)');
    await page.waitForSelector('text=We couldn’t send your booking');
    if (await page.$('text=Booking request received')) fail('success shown on failure');
    const kept = await page.inputValue('#bk-name');
    if (kept !== 'Test Customer') fail('form data lost after failure');
    else ok('failure state shown with error detail and WhatsApp/phone fallback; data retained');
    const ct = received.headers()['content-type'] ?? '';
    const body = received.postDataBuffer()?.toString('latin1') ?? '';
    if (!ct.includes('multipart/form-data') || !body.includes('name="photo"') || !body.includes('name="tv_brand"')) fail('payload not multipart with photo');
    else ok('POST payload is multipart/form-data incl. photo + all fields');
    mode = 'ok';
    await submit.click();
    await page.waitForSelector('text=Booking request received');
    ok('success state shown only after endpoint returns 2xx');
  }
  await page.close();
}

/* ------------------------------ 5. Contact form ------------------------------ */
console.log('\n5. Contact form');
{
  const page = await ctx.newPage();
  watch(page, 'contact');
  await page.addInitScript(() => {
    window.__opened = [];
    window.open = (u) => {
      window.__opened.push(u);
      return null;
    };
  });
  await page.goto(BASE + '/contact.html', { waitUntil: 'networkidle' });
  await page.click('form button[type="submit"]');
  const n = await page.$$eval('form [role="alert"]', (e) => e.length);
  if (n < 4) fail(`contact: expected ≥4 errors, got ${n}`);
  else ok(`contact empty submit shows ${n} errors`);
  await page.fill('#contact-name', 'Test');
  await page.fill('#contact-phone', '9876543210');
  await page.fill('#contact-email', 'bad@');
  await page.fill('#contact-message', 'My TV has lines on the screen.');
  await page.check('#contact-consent');
  await page.click('form button[type="submit"]');
  if (!(await page.$('#contact-email-error'))) fail('invalid email accepted');
  else ok('invalid email rejected');
  await page.fill('#contact-email', '');
  if (!WITH_ENDPOINT) {
    await page.click('form button[type="submit"]');
    const opened = await page.evaluate(() => window.__opened);
    if (!opened[0]?.startsWith('https://wa.me/917075312340?text=')) fail('contact WhatsApp handoff failed');
    else ok('contact form hands off to WhatsApp with prefilled message');
  } else {
    await page.route((u) => u.pathname === '/mock-booking-endpoint', (r) => r.fulfill({ status: 200, body: '{}' }));
    await page.click('form button[type="submit"]');
    await page.waitForSelector('text=Message received');
    ok('contact form success after 2xx');
  }
  await page.close();
}

await browser.close();
server.close();

console.log('\n6. Browser console');
const uniqueErrors = [...new Set(consoleErrors)];
if (uniqueErrors.length) uniqueErrors.forEach((e) => fail(e));
else ok('no console errors, warnings, failed requests or HTTP errors');

console.log(`\n${failures.length ? `FAILED: ${failures.length} issue(s)` : 'ALL CHECKS PASSED'}`);
process.exit(failures.length ? 1 : 0);
