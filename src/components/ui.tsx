import { Link } from 'react-router-dom';
import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { Icon, type IconName } from './Icon';
import { IMAGES, type ImageKey } from '../data/images';

/* ---------------------------------- Layout ---------------------------------- */

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = '',
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-14 md:py-20 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  text,
  align = 'left',
  action,
  dark = false,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  text?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  dark?: boolean;
}) {
  const centered = align === 'center';
  return (
    <div
      className={`mb-8 flex flex-col gap-4 md:mb-10 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <p className={`mb-2 text-sm font-bold uppercase tracking-[0.12em] ${dark ? 'text-brand-100' : 'text-brand'}`}>
            {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className={`text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-3xl md:text-[2.25rem] ${
            dark ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
        </h2>
        {text && <p className={`mt-3 text-base leading-relaxed md:text-lg ${dark ? 'text-white/75' : 'text-muted'}`}>{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/* ---------------------------------- Buttons --------------------------------- */

type Variant = 'primary' | 'navy' | 'outline' | 'whatsapp' | 'light' | 'ghostLight';
type Size = 'sm' | 'md' | 'lg';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-700 shadow-sm shadow-brand/20',
  navy: 'bg-navy text-white hover:bg-navy-700',
  outline: 'bg-white text-navy ring-1 ring-inset ring-line hover:ring-navy/30 hover:bg-surface',
  whatsapp: 'bg-success text-white hover:bg-success-700 shadow-sm shadow-success/20',
  light: 'bg-white text-navy hover:bg-brand-50',
  ghostLight: 'bg-white/10 text-white ring-1 ring-inset ring-white/25 hover:bg-white/15',
};

const SIZES: Record<Size, string> = {
  sm: 'h-10 px-4 text-sm gap-2',
  md: 'h-12 px-5 text-[0.95rem] gap-2',
  lg: 'h-14 px-6 text-base gap-2.5',
};

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', extra = '') {
  return `inline-flex items-center justify-center rounded-xl font-bold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap ${VARIANTS[variant]} ${SIZES[size]} ${extra}`;
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconRight?: IconName;
  className?: string;
  ariaLabel?: string;
}

/** Renders a router Link for internal paths and an anchor for tel:, mailto: and external URLs. */
export function ButtonLink({ href, children, variant = 'primary', size = 'md', icon, iconRight, className = '', ariaLabel }: ButtonLinkProps) {
  const cls = buttonClasses(variant, size, className);
  const iconSize = size === 'sm' ? 16 : 18;
  const content = (
    <>
      {icon && <Icon name={icon} size={iconSize} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={iconSize} />}
    </>
  );
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={cls} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }
  const external = href.startsWith('http');
  return (
    <a href={href} className={cls} aria-label={ariaLabel} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {content}
    </a>
  );
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

/** Inline text link with arrow. */
export function ArrowLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link to={href} className={`group inline-flex items-center gap-1.5 font-bold text-brand hover:text-brand-700 ${className}`}>
      {children}
      <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/* ---------------------------------- Images ---------------------------------- */

export function Picture({
  image,
  alt,
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  className = '',
  imgClassName = '',
  priority = false,
}: {
  image: ImageKey;
  alt?: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  const meta = IMAGES[image];
  const srcset = (ext: string) => meta.widths.map((w) => `/images/${image}-${w}.${ext} ${w}w`).join(', ');
  const fw = meta.fallback;
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcset('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset('webp')} sizes={sizes} />
      <img
        src={`/images/${image}-${fw}.jpg`}
        alt={alt ?? meta.alt}
        width={fw}
        height={Math.round(fw / meta.aspect)}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        {...(priority ? { fetchpriority: 'high' } : {})}
        className={imgClassName}
      />
    </picture>
  );
}

/* ------------------------------- Small pieces ------------------------------- */

export function IconBadge({ name, tone = 'brand', size = 'md' }: { name: IconName; tone?: 'brand' | 'success' | 'navy' | 'light'; size?: 'sm' | 'md' }) {
  const tones = {
    brand: 'bg-brand-50 text-brand',
    success: 'bg-success-50 text-success-700',
    navy: 'bg-navy text-white',
    light: 'bg-white/10 text-white',
  };
  const dims = size === 'sm' ? 'h-10 w-10 rounded-lg' : 'h-12 w-12 rounded-xl';
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${dims} ${tones[tone]}`}>
      <Icon name={name} size={size === 'sm' ? 20 : 22} />
    </span>
  );
}

export function Notice({ tone = 'info', title, children }: { tone?: 'info' | 'warning'; title?: string; children: ReactNode }) {
  const styles = tone === 'warning' ? 'border-amber-200 bg-amber-50 text-amber-900' : 'border-brand-100 bg-brand-50 text-navy';
  return (
    <div className={`flex gap-3 rounded-xl border p-4 text-sm leading-relaxed ${styles}`} role="note">
      <Icon name={tone === 'warning' ? 'alert' : 'info'} size={18} className="mt-0.5 shrink-0" />
      <div>
        {title && <p className="mb-1 font-bold">{title}</p>}
        {children}
      </div>
    </div>
  );
}
