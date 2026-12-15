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

/**
 * Centred section heading in the "Our <red>Expertise</red>" style with a red divider.
 * The last word is highlighted in red unless `highlight` names the words to colour.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  highlight,
  text,
  align = 'center',
  action,
  dark = false,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  highlight?: string;
  text?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  dark?: boolean;
}) {
  const centered = align === 'center';
  let lead = title;
  let accent = '';
  if (highlight && title.includes(highlight)) {
    const i = title.lastIndexOf(highlight);
    lead = title.slice(0, i);
    accent = highlight;
    const tail = title.slice(i + highlight.length);
    if (tail) accent += tail;
  } else {
    const i = title.lastIndexOf(' ');
    if (i > 0) {
      lead = title.slice(0, i + 1);
      accent = title.slice(i + 1);
    }
  }
  return (
    <div className={`mb-9 flex flex-col gap-4 md:mb-12 ${centered ? 'items-center text-center' : 'items-start text-left'}`}>
      <div className={centered ? 'max-w-3xl' : 'max-w-2xl'}>
        {eyebrow && (
          <p className={`mb-2 text-xs font-bold uppercase tracking-[0.16em] ${dark ? 'text-brand-100' : 'text-brand'}`}>{eyebrow}</p>
        )}
        <h2
          id={id}
          className={`text-[1.75rem] font-bold leading-tight tracking-tight sm:text-3xl md:text-[2.25rem] ${dark ? 'text-white' : 'text-ink'}`}
        >
          {lead}
          {accent && <span className={dark ? 'text-[#FF6B66]' : 'text-brand'}>{accent}</span>}
        </h2>
        <span aria-hidden="true" className={`mt-3 flex flex-col gap-[3px] ${centered ? 'items-center' : 'items-start'}`}>
          <span className={`block h-[2px] w-14 rounded ${dark ? 'bg-[#FF6B66]' : 'bg-brand'}`} />
          <span className={`block h-[2px] w-9 rounded ${dark ? 'bg-[#FF6B66]' : 'bg-brand'}`} />
        </span>
        {text && <p className={`mt-4 text-[0.95rem] leading-relaxed md:text-base ${dark ? 'text-white/75' : 'text-muted'}`}>{text}</p>}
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
  outline: 'bg-white text-ink ring-1 ring-inset ring-[#d9d9d9] hover:ring-brand hover:text-brand',
  whatsapp: 'bg-success text-white hover:bg-success-700 shadow-sm shadow-success/20',
  light: 'bg-white text-brand hover:bg-brand-50',
  ghostLight: 'bg-white/10 text-white ring-1 ring-inset ring-white/25 hover:bg-white/15',
};

const SIZES: Record<Size, string> = {
  sm: 'h-10 px-4 text-xs gap-2',
  md: 'h-12 px-5 text-[0.8rem] gap-2',
  lg: 'h-[3.25rem] px-6 text-sm gap-2.5',
};

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', extra = '') {
  return `inline-flex items-center justify-center rounded-[4px] font-bold uppercase tracking-[0.06em] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap ${VARIANTS[variant]} ${SIZES[size]} ${extra}`;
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
    brand: 'bg-white text-brand shadow-circle',
    success: 'bg-success-50 text-success-700',
    navy: 'bg-brand text-white',
    light: 'bg-white/10 text-white',
  };
  const dims = size === 'sm' ? 'h-10 w-10 rounded-full' : 'h-12 w-12 rounded-full';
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
