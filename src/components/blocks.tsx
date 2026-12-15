import { useEffect, useId, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon, type IconName } from './Icon';
import { ArrowLink, ButtonLink, Container, IconBadge, Picture } from './ui';
import { SITE, LINKS } from '../config/site';
import type { FaqItem, Service } from '../data/services';
import type { Problem } from '../data/content';
import type { ImageKey } from '../data/images';
import { BRANDS, BRAND_DISCLAIMER, STEPS } from '../data/content';
import { whatsappLink } from '../lib/whatsapp';

/* --------------------------- Floating / sticky CTAs -------------------------- */

export function FloatingWhatsApp() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      {/* Round call / WhatsApp buttons on the right edge (tablet & desktop) */}
      <div className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 md:flex">
        <a
          href={LINKS.tel}
          aria-label={`Call Television Service Center on ${SITE.phoneDisplay}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand shadow-circle ring-1 ring-black/5 transition hover:scale-105"
        >
          <Icon name="phone" size={22} />
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Television Service Center on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-success shadow-circle ring-1 ring-black/5 transition hover:scale-105"
        >
          <Icon name="whatsapp" size={24} />
        </a>
      </div>
      {/* Scroll to top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`fixed bottom-[5.25rem] right-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-float transition md:bottom-6 ${
          showTop ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <Icon name="chevronDown" size={22} className="rotate-180" />
      </button>
    </>
  );
}

export function MobileContactBar() {
  const { pathname } = useLocation();
  const onBooking = pathname.startsWith('/book-service');
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-3 pt-2 backdrop-blur md:hidden"
      style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className={`grid gap-2 ${onBooking ? 'grid-cols-2' : 'grid-cols-3'}`}>
        <a href={LINKS.tel} className="flex h-12 flex-col items-center justify-center rounded-xl bg-surface text-navy">
          <Icon name="phone" size={18} />
          <span className="text-[0.7rem] font-bold">Call</span>
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 flex-col items-center justify-center rounded-xl bg-success text-white"
        >
          <Icon name="whatsapp" size={18} />
          <span className="text-[0.7rem] font-bold">WhatsApp</span>
        </a>
        {!onBooking && (
          <Link to="/book-service" className="flex h-12 flex-col items-center justify-center rounded-xl bg-brand text-white">
            <Icon name="calendar" size={18} />
            <span className="text-[0.7rem] font-bold">Book</span>
          </Link>
        )}
      </div>
    </div>
  );
}

/* --------------------------------- Breadcrumb -------------------------------- */

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items, dark = true, center = false }: { items: Crumb[]; dark?: boolean; center?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${center ? 'justify-center' : ''} ${dark ? 'text-white/70' : 'text-muted'}`}>
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <Icon name="chevronRight" size={14} className="opacity-60" />}
            {c.to ? (
              <Link to={c.to} className={dark ? 'hover:text-white' : 'hover:text-brand'}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={`font-semibold ${dark ? 'text-white' : 'text-ink'}`}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* --------------------------------- Page hero --------------------------------- */

export function PageHero({
  crumbs,
  eyebrow,
  title,
  text,
  image = 'page-hero-pcb',
  imageAlt = '',
  actions,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  text?: string;
  image?: ImageKey;
  imageAlt?: string;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Picture
        image={image}
        alt={imageAlt}
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 block"
        imgClassName="h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/70" />
      <Container className="relative py-14 text-center md:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs items={crumbs} center />
          {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-100">{eyebrow}</p>}
          <h1 className="text-[2rem] font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[3rem]">{title}</h1>
          <span aria-hidden="true" className="mx-auto mt-4 block h-[3px] w-16 rounded bg-brand" />
          {text && <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">{text}</p>}
          {actions && <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
          {children}
        </div>
      </Container>
    </section>
  );
}

/* -------------------------------- Brand strip ------------------------------- */

function BrandLogo({ b, decorative = false }: { b: (typeof BRANDS)[number]; decorative?: boolean }) {
  return (
    <li className="flex h-16 w-36 shrink-0 items-center justify-center px-3 sm:w-44">
      {b.logo ? (
        <picture className="flex h-full w-full items-center justify-center">
          <source type="image/webp" srcSet={`/images/brands/${b.logo}.webp`} />
          <img
            src={`/images/brands/${b.logo}.png`}
            alt={decorative ? '' : `${b.name} logo`}
            width={b.width}
            height={b.height}
            loading="eager"
            decoding="async"
            className="h-auto max-h-11 w-auto max-w-full object-contain"
          />
        </picture>
      ) : (
        <span className="text-3xl font-extrabold tracking-tight text-[#5a5a5a]">{b.name}</span>
      )}
    </li>
  );
}

/** Auto-scrolling row of brand logos (static, wrapped grid when reduced motion is preferred). */
export function BrandStrip() {
  return (
    <div>
      <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]">
        {/* One track holding two identical rows; moving it by -50% loops seamlessly. */}
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
          <ul className="flex items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
            {BRANDS.map((b) => (
              <BrandLogo key={b.name} b={b} />
            ))}
          </ul>
          <ul aria-hidden="true" className="flex items-center motion-reduce:hidden">
            {BRANDS.map((b) => (
              <BrandLogo key={b.name} b={b} decorative />
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-4 max-w-3xl text-center text-[0.7rem] leading-relaxed text-muted/80">{BRAND_DISCLAIMER}</p>
    </div>
  );
}

/* ---------------------------------- Cards ---------------------------------- */

export function ServiceCard({ service, headingLevel = 3, dark = false }: { service: Service; headingLevel?: 2 | 3; dark?: boolean }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-md transition duration-200 hover:-translate-y-0.5 ${
        dark ? 'bg-navy-700 hover:bg-[#332d2d]' : 'border border-line bg-white shadow-card hover:shadow-card-hover'
      }`}
    >
      <div className="relative overflow-hidden">
        <Picture
          image={service.image}
          alt={service.imageAlt}
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
          imgClassName="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="relative flex flex-1 flex-col p-5 pt-8">
        <span className="absolute -top-6 left-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand shadow-circle">
          <Icon name={service.icon} size={18} />
        </span>
        <H className={`text-lg font-bold ${dark ? 'text-brand-100' : 'text-ink'}`}>
          <Link to={service.path} className="after:absolute after:inset-0 focus-visible:outline-none">
            {service.name}
          </Link>
        </H>
        <p className={`mt-2 flex-1 text-sm leading-relaxed ${dark ? 'text-white/75' : 'text-muted'}`}>{service.cardText}</p>
        <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-bold ${dark ? 'text-white' : 'text-brand'}`}>
          Learn more <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}

export function ProblemCard({ problem }: { problem: Problem }) {
  return (
    <article className="group relative flex gap-4 rounded-sm border-[3px] border-lavender bg-white p-5 transition hover:border-brand/25 hover:shadow-card-hover md:p-6 lg:flex-col">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-brand shadow-circle transition group-hover:bg-brand group-hover:text-white">
        <Icon name={problem.icon} size={24} />
      </span>
      <div className="flex flex-1 flex-col">
        <h3 className="text-[1.05rem] font-bold leading-snug text-ink">
          <Link to={problem.href} className="after:absolute after:inset-0 focus-visible:outline-none">
            {problem.title}
          </Link>
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{problem.description}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand">
          {problem.linkLabel}
          <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}

export function FeatureItem({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <IconBadge name={icon} size="sm" />
      <div>
        <h3 className="font-extrabold text-ink">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{children}</p>
      </div>
    </div>
  );
}

/* ----------------------------------- FAQ ----------------------------------- */

export function FaqAccordion({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();
  return (
    <div className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-white shadow-card">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold hover:bg-surface md:px-6 md:py-5 ${isOpen ? 'text-brand' : 'text-ink'}`}
              >
                <span>{item.q}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${isOpen ? 'rotate-180 bg-brand text-white' : 'bg-surface text-ink'}`}
                >
                  <Icon name="chevronDown" size={18} />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className="px-5 pb-5 text-[0.95rem] leading-relaxed text-muted md:px-6">
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------- How it works ------------------------------ */

export function HowItWorks({ compact = false }: { compact?: boolean }) {
  return (
    <ol className={`grid gap-4 sm:grid-cols-2 ${compact ? 'lg:grid-cols-5' : 'lg:grid-cols-5'}`}>
      {STEPS.map((step, i) => (
        <li key={step.title} className="relative rounded-lg border border-line bg-white p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <IconBadge name={step.icon} size="sm" />
            <span className="text-3xl font-extrabold leading-none text-brand/15" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
          <h3 className="font-extrabold text-ink">
            <span className="sr-only">Step {i + 1}: </span>
            {step.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}

/* --------------------------------- CTA band -------------------------------- */

export function CtaBanner({
  title = 'Having Trouble With Your TV?',
  text = 'Tell us what is happening with your TV. Call, send a WhatsApp message or book a service online and our team will get back to you.',
  waMessage,
}: {
  title?: string;
  text?: string;
  waMessage?: string;
}) {
  return (
    <section
      aria-labelledby="cta-title"
      className="bg-navy-900 bg-[length:180px] text-white"
      style={{ backgroundImage: 'url(/images/cta-pattern.png)' }}
    >
      <Container className="py-12 md:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr_auto] lg:gap-10">
          <h2 id="cta-title" className="text-[1.75rem] font-bold leading-tight tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className="max-w-xl text-white/80">{text}</p>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <ButtonLink href="/book-service" variant="primary" size="lg" icon="calendar">
              Book a Service
            </ButtonLink>
            <ButtonLink href={LINKS.tel} variant="light" size="lg" icon="phone">
              Call Now
            </ButtonLink>
            <ButtonLink href={whatsappLink(waMessage)} variant="whatsapp" size="lg" icon="whatsapp">
              WhatsApp Us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------ Contact options ----------------------------- */

export function ContactOptions({ layout = 'stack' }: { layout?: 'stack' | 'grid' }) {
  const items = [
    { icon: 'phone' as IconName, label: 'Call us', value: SITE.phoneDisplay, href: LINKS.tel, tone: 'brand' as const },
    { icon: 'whatsapp' as IconName, label: 'WhatsApp', value: SITE.phoneDisplay, href: whatsappLink(), tone: 'success' as const },
    { icon: 'mail' as IconName, label: 'Email', value: SITE.email, href: LINKS.mail, tone: 'brand' as const },
  ];
  return (
    <ul className={layout === 'grid' ? 'grid gap-4 sm:grid-cols-3' : 'space-y-3'}>
      {items.map((it) => (
        <li key={it.label} className="min-w-0">
          <a
            href={it.href}
            {...(it.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="flex items-center gap-4 rounded-lg border border-line bg-white p-4 shadow-card transition hover:border-brand/30 hover:shadow-card-hover"
          >
            <IconBadge name={it.icon} tone={it.tone} />
            <span className="min-w-0">
              <span className="block text-xs font-bold uppercase tracking-[0.1em] text-muted">{it.label}</span>
              <span className={`block font-bold text-ink ${it.label === 'Email' ? 'text-[0.82rem] [overflow-wrap:anywhere]' : ''}`}>{it.value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export { ArrowLink };
