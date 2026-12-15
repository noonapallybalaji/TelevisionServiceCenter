import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { Container } from './ui';
import { Logo } from './Header';
import { SITE, LINKS } from '../config/site';
import { SERVICES } from '../data/services';
import { whatsappLink } from '../lib/whatsapp';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about.html', label: 'About Us' },
  { to: '/serives.html', label: 'Services' },
  { to: '/book-service', label: 'Book a Service' },
  { to: '/contact.html', label: 'Contact Us' },
];

export function Footer() {
  const year = import.meta.env.VITE_BUILD_YEAR;
  return (
    <footer className="bg-navy-900 text-white/70">
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.7fr_0.9fr_1.35fr]">
          <div>
            <Link to="/" aria-label={`${SITE.name}, home`} className="inline-block">
              <Logo light />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              TV repair services in {SITE.locality} for LED, LCD, Smart, Android, 4K, OLED, QLED and Plasma TVs.
            </p>
            <div className="mt-5 flex gap-2">
              <a href={LINKS.tel} aria-label="Call us" className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white shadow-[0_6px_16px_rgba(207,32,29,0.35)] hover:bg-brand-700">
                <Icon name="phone" size={18} />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp us"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white shadow-[0_6px_16px_rgba(207,32,29,0.35)] hover:bg-success"
              >
                <Icon name="whatsapp" size={18} />
              </a>
              <a href={LINKS.mail} aria-label="Email us" className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white shadow-[0_6px_16px_rgba(207,32,29,0.35)] hover:bg-brand-700">
                <Icon name="mail" size={18} />
              </a>
            </div>
          </div>

          <nav aria-label="Quick links">
            <h2 className="text-base font-bold text-white after:mt-2.5 after:block after:h-[2px] after:w-8 after:bg-brand">Quick Links</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="TV repair services">
            <h2 className="text-base font-bold text-white after:mt-2.5 after:block after:h-[2px] after:w-8 after:bg-brand">Our Services</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-1">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-base font-bold text-white after:mt-2.5 after:block after:h-[2px] after:w-8 after:bg-brand">Contact</h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <a href={LINKS.tel} className="flex items-start gap-3 hover:text-white">
                  <Icon name="phone" size={18} className="mt-0.5 shrink-0 text-brand" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={LINKS.mail} className="flex items-start gap-3 hover:text-white [overflow-wrap:anywhere]">
                  <Icon name="mail" size={18} className="mt-0.5 shrink-0 text-brand" />
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="mapPin" size={18} className="mt-0.5 shrink-0 text-brand" />
                {SITE.locality}, {SITE.region}, {SITE.country}
              </li>
              <li className="flex items-start gap-3">
                <Icon name="clock" size={18} className="mt-0.5 shrink-0 text-brand" />
                <span>
                  Enquiries: {SITE.advertisedAvailability}
                  <span className="block text-xs text-white/55">Appointment times are confirmed by our team.</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {SITE.name}. All rights reserved. Brand and product names are trademarks of their respective owners.
          </p>
          <ul className="flex gap-5">
            <li>
              <Link to="/privacy.html" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms.html" className="hover:text-white">
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
