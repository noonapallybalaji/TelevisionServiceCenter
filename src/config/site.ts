/**
 * Single source of truth for verified business information.
 * Only details published on the existing website are used here.
 */
export const SITE = {
  name: 'Television Service Center',
  url: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://televisionservicescenter.in',
  phoneDisplay: '+91 70753 12340',
  phoneE164: '+917075312340',
  whatsappNumber: '917075312340',
  email: 'televisionservicecenter19@gmail.com',
  locality: 'Secunderabad',
  region: 'Telangana',
  country: 'India',
  countryCode: 'IN',
  /** Availability as advertised on the existing website (not a confirmed appointment guarantee). */
  advertisedAvailability: '24/7',
} as const;

export const LINKS = {
  tel: `tel:${SITE.phoneE164}`,
  mail: `mailto:${SITE.email}`,
  whatsapp: `https://wa.me/${SITE.whatsappNumber}`,
} as const;

/**
 * Form integration endpoints (configure via environment variables at build time).
 * Any service that accepts a multipart POST and returns a 2xx status works
 * (e.g. Formspree, Getform, Basin, or your own API). See README.
 */
export const FORM_CONFIG = {
  bookingEndpoint: ((import.meta.env.VITE_BOOKING_ENDPOINT as string | undefined) || '').trim(),
  contactEndpoint: (
    (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ||
    (import.meta.env.VITE_BOOKING_ENDPOINT as string | undefined) ||
    ''
  ).trim(),
} as const;
