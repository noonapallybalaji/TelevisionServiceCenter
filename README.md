# Television Service Center: Website

The redesigned website for **Television Service Center**, Secunderabad. It is a fast, mobile-first **static
website**. Every page is prerendered to real HTML at its original public URL, so it can be hosted on any
static host without a server or database.

- **Stack:** React 18, TypeScript, Vite 5, Tailwind CSS 3, React Router 6, Manrope (self-hosted)
- **Output:** plain HTML/CSS/JS in `dist/`, with pages hydrated for client-side navigation
- **Business details:** kept in one file, [`src/config/site.ts`](src/config/site.ts)

---

## Quick start

Requirements: **Node.js 18+** (tested on Node 20) and npm.

```bash
npm install          # install dependencies
npm run dev          # local dev server at http://localhost:5173
npm run build        # type-check, build and prerender into dist/
npm run preview      # serve dist/ at http://localhost:4173
```

To deploy, upload the contents of `dist/` to your host.

### All scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Type-check, client build, SSR build, then prerender every route, `sitemap.xml` and `robots.txt` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TypeScript check only |
| `npm run images` | Regenerate responsive AVIF/WebP/JPEG images from `assets-src/raw/` |
| `npm run test:e2e` | Browser test suite against `dist/` (see [Testing](#testing)) |

---

## Pages and URLs

All existing public URLs are kept exactly as they were, including the original `serives.html` spelling
and the capital **A** in `Android-tv-service.html`. No redirects are needed.

| URL | Page | File in `dist/` |
|---|---|---|
| `/` (also `/index.html`) | Home | `index.html` |
| `/about.html` | About Us | `about.html` |
| `/serives.html` | Services | `serives.html` |
| `/contact.html` | Contact Us | `contact.html` |
| `/terms.html` | Terms and Conditions | `terms.html` |
| `/privacy.html` | Privacy Policy | `privacy.html` |
| `/led-tv-service.html` | LED TV Repair | `led-tv-service.html` |
| `/lcd-tv-service.html` | LCD TV Repair | `lcd-tv-service.html` |
| `/smart-tv-service.html` | Smart TV Repair | `smart-tv-service.html` |
| `/Android-tv-service.html` | Android TV Repair | `Android-tv-service.html` |
| `/4k-tv-service.html` | 4K TV Repair | `4k-tv-service.html` |
| `/oled-tv-service.html` | OLED TV Repair | `oled-tv-service.html` |
| `/qled-tv-service.html` | QLED TV Repair | `qled-tv-service.html` |
| `/plasma-tv-service.html` | Plasma TV Repair | `plasma-tv-service.html` |
| `/book-service` **(new)** | Book a Service | `book-service/index.html` and `book-service.html` |
| any unknown URL | 404 page (noindex) | `404.html` |

`/book-service` is written both as a folder index and as `book-service.html`, so it works on hosts with or
without "clean URL" support. The canonical URL is `/book-service`.

---

## Booking and contact forms (static-site integration)

The site has **no backend**. The forms never show a success message unless a booking has actually been
delivered.

### Option A: external form service (recommended)

Set `VITE_BOOKING_ENDPOINT` at build time to any endpoint that accepts a `multipart/form-data` POST and
returns a 2xx status on success:

1. Create a form at a provider such as [Formspree](https://formspree.io), Getform or Basin, and copy its endpoint URL.
   - The booking form can include a photo, so choose a plan or provider that **accepts file uploads**.
2. Copy `.env.example` to `.env` and set:
   ```
   VITE_BOOKING_ENDPOINT=https://formspree.io/f/your-form-id
   ```
   Or set it as an environment variable in your host's build settings.
3. Run `npm run build` again and redeploy.

The contact form uses the same endpoint unless `VITE_CONTACT_ENDPOINT` is set.

**Fields sent (booking):** `form=booking`, `_subject`, `name`, `mobile` (normalised to 10 digits), `tv_brand`,
`tv_model`, `tv_type`, `tv_problem`, `locality`, `address`, `preferred_date` (YYYY-MM-DD), `description`,
`privacy_consent`, `photo` (optional file, at most 5 MB, JPG/PNG/WebP/HEIC).
**Fields sent (contact):** `form=contact`, `_subject`, `name`, `mobile`, `email`, `message`, `privacy_consent`.

**Behaviour:**
- While sending, the button shows a loading state and is disabled.
- **Success** is shown only on a 2xx response.
- **Failure** (non-2xx, network error or a 25-second timeout) shows the error and keeps all entered data. It also
  offers WhatsApp and phone as fallbacks.

**Custom API:** to use your own booking API instead, point `VITE_BOOKING_ENDPOINT` at it. It must accept the
multipart fields above, return a 2xx status on success, and allow CORS from the site's domain. The request logic
is in [`src/lib/submitForm.ts`](src/lib/submitForm.ts).

### Option B: no endpoint configured (default)

If `VITE_BOOKING_ENDPOINT` is empty, the form still validates every field. The submit button then reads
**"Send Booking via WhatsApp"** and opens `https://wa.me/917075312340` with all booking details pre-filled and
URL-encoded. The page states clearly that the booking is **only received once the customer presses send** in
WhatsApp, and that a photo can be attached in the chat. No data is sent anywhere by the website itself.

---

## Call and WhatsApp

| Action | Link |
|---|---|
| Call | `tel:+917075312340` |
| WhatsApp | `https://wa.me/917075312340?text=…` (pre-filled, URL-encoded message) |

Where they appear:
- **Header:** phone number and WhatsApp button on desktop; a call button on mobile.
- **Floating WhatsApp button:** tablet and desktop.
- **Mobile bottom bar:** Call, WhatsApp and Book.
- **Elsewhere:** hero and CTA sections, service pages (with service-specific messages), the booking page sidebar, the contact page and the footer.

To change the number or email, edit [`src/config/site.ts`](src/config/site.ts) and rebuild.

---

## SEO

- Each page has its own `<title>`, meta description, canonical URL, Open Graph and Twitter tags, all present in the prerendered HTML.
- **Structured data (JSON-LD):**
  - Home: `LocalBusiness`, using only verified details: name, phone, email, Secunderabad/Telangana/IN. No street address, hours, ratings or prices.
  - Service pages: `Service`, `BreadcrumbList` and `FAQPage`.
  - Other pages: `BreadcrumbList`.
- `sitemap.xml` (15 URLs) and `robots.txt` are generated on each build.
- The site uses semantic landmarks, one `<h1>` per page, ordered headings, descriptive image `alt` text and internal links between related services.
- Set `VITE_SITE_URL` if the production domain differs from `https://televisionservicescenter.in`.

Metadata lives in [`src/seo/meta.ts`](src/seo/meta.ts).

---

## Project structure

```
├── index.html                  HTML template (head/app placeholders filled at build)
├── public/                     Static files copied as-is (favicon, images/)
│   └── images/                 Generated responsive images (AVIF/WebP/JPEG)
├── assets-src/raw/             Original licensed photos (input for `npm run images`)
├── scripts/
│   ├── prerender.mjs           Static generation of all routes + sitemap/robots
│   ├── optimize-images.mjs     Image pipeline (sharp)
│   └── e2e.mjs                 Browser test suite (playwright-core + system Edge/Chrome)
└── src/
    ├── config/site.ts          Business details & form endpoints
    ├── data/                   Content: services.ts (8 TV types), content.ts, images.ts
    ├── seo/meta.ts             Per-page metadata & JSON-LD
    ├── lib/                    whatsapp.ts, validation.ts, submitForm.ts
    ├── components/
    │   ├── ui.tsx              Container, Section, SectionHeading, Button/ButtonLink, Picture, IconBadge, Notice
    │   ├── blocks.tsx          ServiceCard, ProblemCard, FaqAccordion, Breadcrumbs, PageHero, HowItWorks,
    │   │                       CtaBanner, ContactOptions, FloatingWhatsApp, MobileContactBar
    │   ├── form.tsx            Field, FormSection (labels, required markers, hints, errors)
    │   ├── Header.tsx / Footer.tsx / Layout.tsx / LegalLayout.tsx / Icon.tsx
    ├── pages/                  One file per page; ServicePage.tsx renders all 8 TV pages from data
    ├── entry-client.tsx        Hydration entry
    └── entry-server.tsx        Render entry used by the prerender step
```

**Design tokens** are in `tailwind.config.js`. The palette follows the business's existing site, authorisedtvrepair.com:
- `brand` red `#CF201D`
- `navy` (dark tones) `#1A1A1A`, `#2B2626` and `#4E4747`, with footer black `#07080B`
- `surface` `#F7F7F7`, `mist` (top bar) `#ECF0F4`
- `ink` `#222222`, `muted` `#555555`, `line` `#EBEBEB`, `lavender` (card borders) `#F3F3FF`
- `success` (WhatsApp) `#12A878`

The font is Roboto (self-hosted via `@fontsource-variable/roboto`). The design patterns also follow the reference:
- top info bar
- square uppercase buttons
- centred "Our **Red**" headings with a red divider
- full-width photo heroes with a dark overlay
- a brand-logo strip, a charcoal services band, a black CTA band and footer
- round call and WhatsApp buttons, plus a red back-to-top button

### Editing content

- **Service pages:** [`src/data/services.ts`](src/data/services.ts) holds the hero, intro, problems, repairs, FAQs, related services and meta for each TV type.
- **Home page content:** [`src/data/content.ts`](src/data/content.ts) holds problems, highlights, steps, the "why choose us" items, the gallery and the FAQs.
- **Legal pages:** `src/pages/TermsPage.tsx` and `src/pages/PrivacyPage.tsx`.

---

## Deployment (static hosting)

### Render (configured, recommended for this repo)

The repository includes a [`render.yaml`](render.yaml) Blueprint, so Render picks up all settings automatically.

1. Sign in at [dashboard.render.com](https://dashboard.render.com) and connect your GitHub account.
2. Click **New → Blueprint**, select the `TelevisionServiceCenter` repository, then **Apply**.
3. Render runs `npm ci && npm run build` with Node 20 and publishes `dist/` on its CDN. Static sites are free.
4. Your site is live at `https://television-service-center.onrender.com` (or a similar address Render assigns).
5. **Custom domain:** Settings → Custom Domains → add `televisionservicescenter.in` and `www.televisionservicescenter.in`,
   then create the DNS records Render shows you at your domain registrar. HTTPS certificates are issued automatically.

What `render.yaml` configures:

| Setting | Value |
|---|---|
| Service | Static site, branch `main`, auto-deploy on every push |
| Build / publish | `npm ci && npm run build` → `./dist` |
| Node.js | 20 (`NODE_VERSION`, also `.node-version` and `engines` in `package.json`) |
| Env vars | `VITE_SITE_URL=https://televisionservicescenter.in` |
| Rewrites | `/book-service` → `/book-service/index.html`; any missing URL → `/404.html` |
| Headers | 1-year immutable cache for `/assets/*`, 30-day cache for `/images/*`, `nosniff`, `SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy` |

Notes:
- Rewrites apply **only when no file exists** at the URL, so the real pages (`/about.html`, `/serives.html`,
  `/Android-tv-service.html` …) are always served directly.
- The catch-all shows the custom "page not found" page. That page carries a `noindex` tag, so search engines will not index missing URLs.
- **Booking form endpoint:** when you have one, add `VITE_BOOKING_ENDPOINT` under the service's **Environment** tab, then
  click **Manual Deploy → Deploy latest commit**. Vite reads it at build time, so a rebuild is required.
- If the site domain is not `televisionservicescenter.in`, change `VITE_SITE_URL` the same way.

### Other hosts

Build with `npm run build` and upload `dist/`.

| Host | Settings |
|---|---|
| **Render** | Use `render.yaml` (see above). |
| **Netlify** | Build command `npm run build`, publish directory `dist`. Add env vars under Site settings → Environment variables. `404.html` is used automatically. |
| **Vercel** | Framework preset "Other", build command `npm run build`, output directory `dist`. |
| **Cloudflare Pages** | Build command `npm run build`, output directory `dist`. |
| **GitHub Pages** | Build locally or in GitHub Actions and publish `dist/`. `404.html` and extension-less `/book-service` both work. |
| **Apache / cPanel / shared hosting** | Upload the *contents* of `dist/` to `public_html/`. Add `ErrorDocument 404 /404.html` to `.htaccess`. |
| **Nginx** | `root /path/to/dist; try_files $uri $uri.html $uri/ =404; error_page 404 /404.html;` |

Do **not** turn on a global "SPA fallback" rewrite to `index.html`. Every page already exists as its own
HTML file, and a fallback would hide real 404s from search engines.

Recommended cache headers: long-term caching for `/assets/*` (hashed filenames) and `/images/*`; short caching for `*.html`.

---

## Testing

`scripts/e2e.mjs` runs a real browser (installed Microsoft Edge via `playwright-core`; no browser download needed)
against a static server that behaves like a typical host.

```bash
npm run build && npm run test:e2e                 # default build (WhatsApp hand-off)
node scripts/e2e.mjs dist --screens               # also save screenshots to .tmp/screens
# Endpoint mode: build with a mock endpoint, then test success/failure handling
VITE_BOOKING_ENDPOINT=/mock-booking-endpoint npm run build && node scripts/e2e.mjs dist --endpoint
```

(On Git Bash for Windows, prefix the endpoint build with `MSYS_NO_PATHCONV=1`.)

**What the suite checks:**
- **Routes and SEO:** every route returns 200 with exactly one `<h1>`, plus title, description, canonical, Open Graph tags and valid JSON-LD. Titles and descriptions are unique and heading levels don't skip.
- **Links:** every internal link resolves. Call, WhatsApp and email links point to the verified number and address, and there are no `#` placeholder links.
- **Layout:** no horizontal scrolling at 360, 390, 430, 768, 1024 and 1440 px, and every image (including lazy-loaded ones) loads.
- **Navigation:** the mobile menu, the desktop services dropdown, client-side title updates, problem cards pre-selecting the booking form, and the FAQ accordion.
- **Forms:** booking validation (required fields, Indian mobile format, past dates, file size), the WhatsApp hand-off URL, a loading state, failure with data kept, success only after a 2xx, and the contact form.
- **Console:** zero browser console errors or warnings and zero failed requests.

---

## Configuration still required before launch

1. **Booking form service (recommended):** create a form endpoint that accepts file uploads, set `VITE_BOOKING_ENDPOINT` (and optionally `VITE_CONTACT_ENDPOINT`), then rebuild. Without it, bookings go through WhatsApp.
2. **Business policy confirmations.** The Terms page marks these as "Requires business confirmation" instead of inventing them:
   - warranty period for repairs
   - accepted payment methods
   - whether diagnosis or visit charges apply
3. **Optional facts to add once verified:**
   - street address or map
   - areas served
   - doorstep-service coverage
   - supported brands
   - opening hours (the site currently shows the advertised "24/7" for enquiries only)
4. **Domain:** set `VITE_SITE_URL` if it is not `https://televisionservicescenter.in`. After launch, submit `sitemap.xml` in Google Search Console.
5. **Photos:** replace the stock photos with real workshop photos when available (see `IMAGE_CREDITS.md`).

## Content integrity notes

To keep the site trustworthy, the redesign removed the following unverified items from the old website:
- conflicting "8+" and "25+" years of experience
- counters (1200 projects, 1500 clients, 400 staff, 50 awards)
- testimonials
- "certified technicians" and "genuine parts" claims
- warranty and satisfaction guarantees
- the `[X]` and `[insert payment methods]` placeholders and the stray "SS LED TV Service Center" name in the terms

Spelling was also corrected, for example "Secundrabad" became "Secunderabad". The advertised 24/7 availability is
presented only as availability for enquiries, with appointment times confirmed by the team.
