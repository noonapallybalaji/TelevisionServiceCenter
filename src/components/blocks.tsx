import { useId, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon, type IconName } from './Icon';
import { ArrowLink, ButtonLink, Container, IconBadge, Picture } from './ui';
import { SITE, LINKS } from '../config/site';
import type { FaqItem, Service } from '../data/services';
import type { Problem } from '../data/content';
import type { ImageKey } from '../data/images';
import { STEPS } from '../data/content';
import { whatsappLink } from '../lib/whatsapp';

/* --------------------------- Floating / sticky CTAs -------------------------- */

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Television Service Center on WhatsApp"
      className="group fixed bottom-6 right-6 z-30 hidden items-center gap-2 rounded-full bg-success p-3.5 text-white shadow-float transition hover:bg-success-700 md:flex"
    >
      <Icon name="whatsapp" size={28} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-200 group-hover:max-w-[8rem] group-hover:pr-1">
        WhatsApp us
      </span>
    </a>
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

export function Breadcrumbs({ items, dark = true }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? 'text-white/65' : 'text-muted'}`}>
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
  image,
  imageAlt,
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
    <section className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand/25 blur-3xl" />
      <Container className={`relative py-12 md:py-16 ${image ? 'lg:py-16' : 'lg:py-20'}`}>
        <div className={image ? 'grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]' : 'max-w-3xl'}>
          <div>
            <Breadcrumbs items={crumbs} />
            {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-brand-100">{eyebrow}</p>}
            <h1 className="text-[2rem] font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[3rem]">{title}</h1>
            {text && <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">{text}</p>}
            {actions && <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
            {children}
          </div>
          {image && (
            <div className="relative">
              <Picture
                image={image}
                alt={imageAlt}
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="block overflow-hidden rounded-2xl ring-1 ring-white/10"
                imgClassName="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------- Cards ---------------------------------- */

export function ServiceCard({ service, headingLevel = 3 }: { service: Service; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="relative overflow-hidden">
        <Picture
          image={service.image}
          alt={service.imageAlt}
          sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
          imgClassName="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/95 text-brand shadow-sm">
          <Icon name={service.icon} size={18} />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <H className="text-lg font-extrabold text-ink">
          <Link to={service.path} className="after:absolute after:inset-0 focus-visible:outline-none">
            {service.name}
          </Link>
        </H>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.cardText}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand">
          Learn more <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}

export function ProblemCard({ problem }: { problem: Problem }) {
  return (
    <article className="group relative flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition hover:border-brand/30 hover:shadow-card-hover sm:flex-col">
      <IconBadge name={problem.icon} />
      <div className="flex flex-1 flex-col">
        <h3 className="font-extrabold leading-snug text-ink">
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
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white shadow-card">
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
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-ink hover:bg-surface md:px-6 md:py-5"
              >
                <span>{item.q}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${isOpen ? 'rotate-180 bg-brand text-white' : 'bg-surface text-navy'}`}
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
        <li key={step.title} className="relative rounded-2xl border border-line bg-white p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <IconBadge name={step.icon} size="sm" />
            <span className="text-3xl font-extrabold leading-none text-line" aria-hidden="true">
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
    <section aria-labelledby="cta-title" className="py-14 md:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-10 text-white sm:px-10 md:py-14 lg:px-14">
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-brand/30 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 id="cta-title" className="text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-3xl md:text-4xl">
                {title}
              </h2>
              <p className="mt-3 max-w-xl text-white/75 md:text-lg">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <ButtonLink href={LINKS.tel} variant="light" size="lg" icon="phone">
                Call Now
              </ButtonLink>
              <ButtonLink href={whatsappLink(waMessage)} variant="whatsapp" size="lg" icon="whatsapp">
                WhatsApp Us
              </ButtonLink>
              <ButtonLink href="/book-service" variant="primary" size="lg" icon="calendar">
                Book a Service
              </ButtonLink>
            </div>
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
            className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-card transition hover:border-brand/30 hover:shadow-card-hover"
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
