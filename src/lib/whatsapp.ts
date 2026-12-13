import { LINKS } from '../config/site';

export const DEFAULT_WA_MESSAGE =
  'Hello Television Service Center, I would like to enquire about a TV repair.';

/** Builds a wa.me link with a URL-encoded, prefilled message. */
export function whatsappLink(message: string = DEFAULT_WA_MESSAGE): string {
  return `${LINKS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function serviceWhatsappMessage(serviceName: string): string {
  return `Hello Television Service Center, I would like to enquire about ${serviceName}. My TV brand and problem: `;
}
