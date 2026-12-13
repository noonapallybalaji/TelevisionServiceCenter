import { SITE } from '../config/site';
import { SERVICES, type Service } from '../data/services';
import { HOME_FAQS } from '../data/content';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Canonical path (defaults to path). */
  canonical?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
  /** Include in sitemap.xml */
  sitemap?: { priority: number; changefreq: 'weekly' | 'monthly' | 'yearly' };
}

const abs = (p: string) => `${SITE.url}${p}`;
const OG_IMAGE = '/images/og-image.jpg';

export const BUSINESS_ID = `${SITE.url}/#business`;

/** LocalBusiness built only from verified details (no street address, hours, ratings or prices). */
export function localBusinessLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: SITE.name,
    url: abs('/'),
    image: abs(OG_IMAGE),
    logo: abs('/apple-touch-icon.png'),
    telephone: SITE.phoneE164,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      addressCountry: SITE.countryCode,
    },
    description: 'TV repair services for LED, LCD, Smart, Android, 4K, OLED, QLED and Plasma TVs in Secunderabad, Telangana.',
    makesOffer: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, url: abs(s.path) },
    })),
  };
}

function breadcrumbLd(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

function faqLd(faqs: { q: string; a: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

function serviceLd(s: Service): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: abs(s.path),
    image: abs(`/images/${s.image}-800.jpg`),
    provider: { '@type': 'LocalBusiness', '@id': BUSINESS_ID, name: SITE.name, telephone: SITE.phoneE164 },
  };
}

const HOME = { name: 'Home', path: '/' };
const SERVICES_CRUMB = { name: 'Services', path: '/serives.html' };

export const PAGES: PageMeta[] = [
  {
    path: '/',
    title: 'TV Repair in Secunderabad | LED, LCD, Smart & OLED TV Repair | Television Service Center',
    description:
      'Professional TV repair in Secunderabad for LED, LCD, Smart, Android, 4K, OLED, QLED and Plasma TVs. Call or WhatsApp +91 70753 12340 or book a service online.',
    jsonLd: [localBusinessLd(), faqLd(HOME_FAQS)],
    sitemap: { priority: 1.0, changefreq: 'monthly' },
  },
  {
    path: '/about.html',
    title: 'About Us | Television Service Center, Secunderabad',
    description:
      'Learn about Television Service Center in Secunderabad: our approach to TV repair, from careful diagnosis and clear estimates to repair and testing.',
    jsonLd: [breadcrumbLd([HOME, { name: 'About Us', path: '/about.html' }])],
    sitemap: { priority: 0.7, changefreq: 'yearly' },
  },
  {
    path: '/serives.html',
    title: 'TV Repair Services | LED, LCD, Smart, 4K, OLED & QLED | Television Service Center',
    description:
      'Explore our TV repair services for LED, LCD, Smart, Android, 4K, OLED, QLED and Plasma TVs. Find common problems and book a repair in Secunderabad.',
    jsonLd: [breadcrumbLd([HOME, SERVICES_CRUMB])],
    sitemap: { priority: 0.9, changefreq: 'monthly' },
  },
  {
    path: '/contact.html',
    title: 'Contact Us | Television Service Center, Secunderabad',
    description:
      'Contact Television Service Center by phone or WhatsApp on +91 70753 12340, by email, or send an enquiry online. Based in Secunderabad, Telangana.',
    jsonLd: [breadcrumbLd([HOME, { name: 'Contact Us', path: '/contact.html' }])],
    sitemap: { priority: 0.8, changefreq: 'yearly' },
  },
  {
    path: '/book-service',
    title: 'Book a TV Repair Service | Television Service Center',
    description:
      'Book a TV repair with Television Service Center. Share your TV brand, type and problem online, and our team will contact you to arrange the next step.',
    jsonLd: [breadcrumbLd([HOME, { name: 'Book a Service', path: '/book-service' }])],
    sitemap: { priority: 0.9, changefreq: 'yearly' },
  },
  {
    path: '/terms.html',
    title: 'Terms and Conditions | Television Service Center',
    description: 'Terms and conditions for TV repair services provided by Television Service Center, Secunderabad.',
    jsonLd: [breadcrumbLd([HOME, { name: 'Terms and Conditions', path: '/terms.html' }])],
    sitemap: { priority: 0.3, changefreq: 'yearly' },
  },
  {
    path: '/privacy.html',
    title: 'Privacy Policy | Television Service Center',
    description:
      'How Television Service Center collects, uses and protects the personal information you share through enquiries, bookings, calls and WhatsApp.',
    jsonLd: [breadcrumbLd([HOME, { name: 'Privacy Policy', path: '/privacy.html' }])],
    sitemap: { priority: 0.3, changefreq: 'yearly' },
  },
  ...SERVICES.map<PageMeta>((s) => ({
    path: s.path,
    title: s.metaTitle,
    description: s.metaDescription,
    ogImage: `/images/${s.image}-1200.jpg`,
    jsonLd: [serviceLd(s), breadcrumbLd([HOME, SERVICES_CRUMB, { name: s.name, path: s.path }]), faqLd(s.faqs)],
    sitemap: { priority: 0.8, changefreq: 'monthly' },
  })),
  {
    path: '/404',
    title: 'Page Not Found | Television Service Center',
    description: 'The page you were looking for could not be found.',
    noindex: true,
  },
];

const NOT_FOUND = PAGES[PAGES.length - 1];

export function normalisePath(pathname: string): string {
  if (pathname === '/index.html' || pathname === '') return '/';
  if (pathname.length > 1 && pathname.endsWith('/')) pathname = pathname.slice(0, -1);
  if (pathname === '/book-service.html') return '/book-service';
  return pathname;
}

export function getPageMeta(pathname: string): PageMeta {
  const p = normalisePath(pathname);
  return PAGES.find((m) => m.path === p) ?? NOT_FOUND;
}

export function absoluteUrl(path: string): string {
  return abs(path);
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Serialises head tags for the prerendered HTML. */
export function renderHeadTags(meta: PageMeta): string {
  const canonical = abs(meta.canonical ?? meta.path);
  const image = abs(meta.ogImage ?? OG_IMAGE);
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex ? `<meta name="robots" content="noindex, follow" />` : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    meta.noindex ? '' : `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="${meta.ogType ?? 'website'}" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    ...(meta.jsonLd ?? []).map((ld) => `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`),
  ];
  return tags.filter(Boolean).join('\n    ');
}
