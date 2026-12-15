import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Icon } from './Icon';
import { ButtonLink, Container } from './ui';
import { SITE, LINKS } from '../config/site';
import { SERVICES } from '../data/services';
import { whatsappLink } from '../lib/whatsapp';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about.html', label: 'About' },
  { to: '/serives.html', label: 'Services' },
  { to: '/contact.html', label: 'Contact' },
];

/** Wordmark with a crossed-tools mark, styled after the red/charcoal brand palette. */
export function Logo({ light = false }: { light?: boolean }) {
  const red = '#CF201D';
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true" className="shrink-0">
        {/* screwdriver */}
        <path d="M9 31 22.5 17.5" stroke={red} strokeWidth="3.2" strokeLinecap="round" />
        <path d="m22 18 6.5-6.5 2.8 2.8L24.8 20.8z" fill="none" stroke={red} strokeWidth="2.4" strokeLinejoin="round" />
        {/* wrench */}
        <path
          d="M30.5 31 17 17.5m-3.2-1.3a5.5 5.5 0 0 1-6.6-7.4l3.4 3.4 2.9-.6.6-2.9-3.4-3.4a5.5 5.5 0 0 1 7.4 6.6"
          fill="none"
          stroke={light ? '#FFFFFF' : '#222222'}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`h-9 w-px ${light ? 'bg-white/30' : 'bg-[#cfcfcf]'}`} aria-hidden="true" />
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-extrabold uppercase tracking-tight text-brand sm:text-[1.15rem]">Television</span>
        <span className={`mt-1 text-[0.62rem] font-bold uppercase tracking-[0.2em] ${light ? 'text-white/80' : 'text-ink'}`}>
          Service Center
        </span>
      </span>
    </span>
  );
}

/** Slim information bar above the header (desktop), as on the reference design. */
export function TopBar() {
  return (
    <div className="hidden bg-mist text-[0.8rem] text-ink lg:block">
      <Container className="flex h-9 items-center justify-between">
        <ul className="flex items-center gap-6">
          <li className="flex items-center gap-1.5">
            <Icon name="mapPin" size={14} className="text-brand" />
            {SITE.locality}, {SITE.region}
          </li>
          <li>
            <a href={LINKS.tel} className="flex items-center gap-1.5 hover:text-brand">
              <Icon name="phone" size={14} className="text-brand" />
              {SITE.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={LINKS.mail} className="flex items-center gap-1.5 hover:text-brand">
              <Icon name="mail" size={14} className="text-brand" />
              {SITE.email}
            </a>
          </li>
        </ul>
        <p className="flex items-center gap-1.5">
          <Icon name="clock" size={14} className="text-brand" />
          Enquiries {SITE.advertisedAvailability}
        </p>
      </Container>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLLIElement>(null);

  // Close menus on route change
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open; close on Escape
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close the services dropdown on outside click
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [servicesOpen]);

  const isServicesActive = location.pathname === '/serives.html' || SERVICES.some((s) => s.path === location.pathname);

  const linkCls = (active: boolean) =>
    `rounded-lg px-3 py-2 text-[0.95rem] font-semibold transition-colors ${
      active ? 'text-brand' : 'text-ink hover:text-brand'
    }`;

  return (
    <header className={`sticky top-0 z-40 border-b bg-white transition-shadow ${scrolled ? 'border-line shadow-sm' : 'border-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-ink focus:shadow">
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[4.75rem]">
        <Link to="/" aria-label={`${SITE.name}, home`} className="rounded-lg focus-visible:outline-brand">
          <Logo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) =>
              item.label === 'Services' ? (
                <li key={item.to} className="relative" ref={dropdownRef}>
                  <div className="flex items-center">
                    <NavLink to={item.to} className={() => linkCls(isServicesActive) + ' pr-1'}>
                      Services
                    </NavLink>
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="services-menu"
                      aria-label="Show TV repair services"
                      onClick={() => setServicesOpen((v) => !v)}
                      className="rounded-md p-1 text-muted hover:text-brand"
                    >
                      <Icon name="chevronDown" size={16} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  {servicesOpen && (
                    <div id="services-menu" className="absolute left-1/2 top-full z-50 mt-2 w-[30rem] -translate-x-1/2 rounded-lg border border-line bg-white p-3 shadow-card-hover">
                      <ul className="grid grid-cols-2 gap-1">
                        {SERVICES.map((s) => (
                          <li key={s.id}>
                            <Link to={s.path} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-surface">
                              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand">
                                <Icon name={s.icon} size={18} />
                              </span>
                              <span className="text-sm font-bold text-ink">{s.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link to="/serives.html" className="mt-2 flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-sm font-bold text-navy hover:bg-brand-50">
                        View all services <Icon name="arrowRight" size={16} />
                      </Link>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.to}>
                  <NavLink to={item.to} end className={({ isActive }) => linkCls(isActive || (item.to === '/' && location.pathname === '/index.html'))}>
                    {item.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a href={LINKS.tel} className="flex items-center gap-2 rounded px-3 py-2 text-sm font-bold text-ink hover:text-brand">
            <Icon name="phone" size={18} className="text-brand" />
            {SITE.phoneDisplay}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-success-50 text-success-700 hover:bg-success hover:text-white"
          >
            <Icon name="whatsapp" size={20} />
          </a>
          <ButtonLink href="/book-service" size="sm" className="!h-11 px-6">
            Book a Service
          </ButtonLink>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <a href={LINKS.tel} aria-label={`Call ${SITE.phoneDisplay}`} className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand">
            <Icon name="phone" size={20} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-xl text-navy hover:bg-surface"
          >
            <Icon name={open ? 'x' : 'menu'} size={24} />
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-white lg:hidden">
          <nav aria-label="Mobile" className="px-4 pb-28 pt-4 sm:px-6">
            <ul className="space-y-1">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-bold ${isActive ? 'bg-brand-50 text-brand' : 'text-ink hover:bg-surface'}`
                    }
                  >
                    {item.label}
                    <Icon name="chevronRight" size={18} className="text-muted" />
                  </NavLink>
                </li>
              ))}
            </ul>
            <p className="mb-2 mt-6 px-4 text-xs font-bold uppercase tracking-[0.14em] text-muted">TV repair services</p>
            <ul className="grid grid-cols-2 gap-2">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to={s.path} className="flex items-center gap-2 rounded-xl border border-line px-3 py-3 text-sm font-semibold text-ink hover:border-brand/40">
                    <Icon name={s.icon} size={16} className="shrink-0 text-brand" />
                    {s.shortName}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3">
              <ButtonLink href="/book-service" size="lg" icon="calendar">
                Book a Service
              </ButtonLink>
              <div className="grid grid-cols-2 gap-3">
                <ButtonLink href={LINKS.tel} variant="outline" icon="phone">
                  Call Now
                </ButtonLink>
                <ButtonLink href={whatsappLink()} variant="whatsapp" icon="whatsapp">
                  WhatsApp
                </ButtonLink>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
