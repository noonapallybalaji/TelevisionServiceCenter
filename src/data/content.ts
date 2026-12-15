import type { IconName } from '../components/Icon';
import type { FaqItem } from './services';
import type { ImageKey } from './images';

export interface Problem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  href: string;
  linkLabel: string;
}

/** Problem ids double as the TV Problem options on the booking form. */
export const PROBLEMS: Problem[] = [
  {
    id: 'not-turning-on',
    title: 'TV Not Turning On',
    description: 'No standby light, clicking sounds or the TV switching off on its own.',
    icon: 'power',
    href: '/book-service?problem=not-turning-on',
    linkLabel: 'Book a repair',
  },
  {
    id: 'no-display',
    title: 'No Display / Black Screen',
    description: 'Sound plays but the screen stays dark or blank.',
    icon: 'monitorOff',
    href: '/book-service?problem=no-display',
    linkLabel: 'Book a repair',
  },
  {
    id: 'screen-lines',
    title: 'Screen Lines',
    description: 'Vertical or horizontal lines, bands or blocks across the picture.',
    icon: 'lines',
    href: '/lcd-tv-service.html',
    linkLabel: 'LCD & panel faults',
  },
  {
    id: 'no-sound',
    title: 'No Sound',
    description: 'Picture works but audio is missing, crackling or distorted.',
    icon: 'volumeX',
    href: '/book-service?problem=no-sound',
    linkLabel: 'Book a repair',
  },
  {
    id: 'backlight',
    title: 'Backlight Issues',
    description: 'Dim, uneven or flickering brightness and dark patches.',
    icon: 'sun',
    href: '/led-tv-service.html',
    linkLabel: 'LED TV repair',
  },
  {
    id: 'power-supply',
    title: 'Power Supply Issues',
    description: 'Random shutdowns, restarts or a TV stuck in standby.',
    icon: 'zap',
    href: '/book-service?problem=power-supply',
    linkLabel: 'Book a repair',
  },
  {
    id: 'motherboard',
    title: 'Motherboard Issues',
    description: 'Freezing, boot loops, input failures or menus not responding.',
    icon: 'cpu',
    href: '/book-service?problem=motherboard',
    linkLabel: 'Book a repair',
  },
  {
    id: 'connectivity',
    title: 'Smart TV Connectivity Problems',
    description: 'Wi-Fi drops, apps not loading or casting not working.',
    icon: 'wifi',
    href: '/smart-tv-service.html',
    linkLabel: 'Smart TV repair',
  },
];

export const PROBLEM_OPTIONS = [
  ...PROBLEMS.map((p) => ({ value: p.id, label: p.title })),
  { value: 'broken-screen', label: 'Broken / Cracked Screen' },
  { value: 'remote-input', label: 'Remote, HDMI or USB Problem' },
  { value: 'other', label: 'Other / Not sure' },
];

export const HIGHLIGHTS: { title: string; description: string; icon: IconName }[] = [
  { title: 'Expert TV Repair', description: 'Fault diagnosis before any repair work.', icon: 'wrench' },
  { title: 'Multiple TV Types', description: 'LED, LCD, Smart, Android, 4K, OLED, QLED and Plasma.', icon: 'layers' },
  { title: 'Convenient Enquiry', description: 'Call, WhatsApp or book online.', icon: 'message' },
  { title: 'Customer Support', description: 'Clear updates from enquiry to handover.', icon: 'headset' },
];

export const STEPS: { title: string; description: string; icon: IconName }[] = [
  { title: 'Submit your enquiry', description: 'Book online, call or WhatsApp us with your TV details and problem.', icon: 'clipboard' },
  { title: 'Our team contacts you', description: 'We call you back to understand the issue and arrange the next step.', icon: 'phone' },
  { title: 'Inspection & diagnosis', description: 'Your TV is inspected to identify the cause of the fault.', icon: 'search' },
  { title: 'Estimate & your approval', description: 'We explain the repair and estimate. Work starts only after you agree.', icon: 'receipt' },
  { title: 'Repair & testing', description: 'The repair is carried out and the TV is tested before handover.', icon: 'activity' },
];

export const WHY_US: { title: string; description: string; icon: IconName }[] = [
  {
    title: 'Diagnosis comes first',
    description: 'We find the cause of the fault before recommending a repair, instead of guessing.',
    icon: 'search',
  },
  {
    title: 'Your approval before work',
    description: 'You receive an estimate and decide whether to proceed. No repair starts without your go-ahead.',
    icon: 'checkCircle',
  },
  {
    title: 'Clear explanations',
    description: 'We explain what is wrong in plain language, including when a repair may not be worthwhile.',
    icon: 'eye',
  },
  {
    title: 'All major TV technologies',
    description: 'From older LCD and plasma sets to Smart, Android, 4K, OLED and QLED TVs.',
    icon: 'layers',
  },
  {
    title: 'Easy to reach',
    description: 'Call, WhatsApp, email or book online. Whichever suits you best.',
    icon: 'message',
  },
  {
    title: 'Tested before handover',
    description: 'Repaired TVs are checked for picture, sound and power before they are returned.',
    icon: 'activity',
  },
];

export const GALLERY: { image: ImageKey; caption: string }[] = [
  { image: 'tv-board-testing', caption: 'TV inspection and board testing' },
  { image: 'technician-tv-panel-tall', caption: 'Technician working on a flat-screen TV' },
  { image: 'tv-mainboard-closeup', caption: 'TV main board close-up' },
  { image: 'hero-tv-repair', caption: 'Display and power board repair' },
  { image: 'repair-workstation', caption: 'Repair workstation and test equipment' },
  { image: 'soldering-board', caption: 'Component-level soldering work' },
];

export const HOME_FAQS: FaqItem[] = [
  {
    q: 'Which TV types do you repair?',
    a: 'We provide repair services for LED, LCD, Smart, Android, 4K, OLED, QLED and Plasma TVs. Each TV type has its own page on this website with common problems and repair information.',
  },
  {
    q: 'Which brands do you support?',
    a: 'We repair TVs from all major brands, including Samsung, LG, Sony, Panasonic, Mi (Xiaomi), OnePlus, TCL, Toshiba and Vu, as well as many other makes. Share your TV brand and model number when you contact us and we will confirm the details for your TV.',
  },
  {
    q: 'How can I book a repair?',
    a: 'You can fill in the online booking form, call us on +91 70753 12340, or send a WhatsApp message to the same number. Our team will contact you to discuss the problem and arrange the next step.',
  },
  {
    q: 'Do you provide doorstep service?',
    a: 'Whether an at-home visit is possible depends on your location and the type of problem. Please call or WhatsApp us with your locality and TV details, and we will confirm what is available.',
  },
  {
    q: 'How are repair charges determined?',
    a: 'Charges depend on the fault found during diagnosis, the parts required and the work involved. We explain the estimate to you, and repair work begins only after your approval. Please contact us to ask about any inspection or visit charges.',
  },
  {
    q: 'Is there a warranty on repairs?',
    a: 'Warranty terms can vary depending on the type of repair and parts used. Please ask our team about the warranty applicable to your repair before you approve the work.',
  },
  {
    q: 'How long does a repair take?',
    a: 'It depends on the fault and whether parts need to be sourced. Some issues can be resolved quickly, while others take longer. We will give you an expected timeline along with your estimate.',
  },
];

/** TV brands the business repairs (as listed on its existing website, authorisedtvrepair.com). */
export const BRANDS: { name: string; logo?: string; width?: number; height?: number }[] = [
  { name: 'Samsung', logo: 'samsung', width: 289, height: 96 },
  { name: 'Sony', logo: 'sony', width: 320, height: 56 },
  { name: 'LG' },
  { name: 'Panasonic', logo: 'panasonic', width: 320, height: 47 },
  { name: 'Mi (Xiaomi)', logo: 'xiaomi', width: 320, height: 88 },
  { name: 'OnePlus', logo: 'oneplus', width: 320, height: 73 },
  { name: 'TCL', logo: 'tcl', width: 295, height: 96 },
  { name: 'Toshiba', logo: 'toshiba', width: 320, height: 49 },
  { name: 'Vu', logo: 'vu', width: 208, height: 96 },
];

export const BRAND_DISCLAIMER =
  'Brand names and logos are trademarks of their respective owners. They are shown only to indicate the TV brands we repair and do not imply any affiliation with, or authorisation by, these manufacturers.';
