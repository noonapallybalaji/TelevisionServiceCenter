import type { ReactNode } from 'react';
import { Icon } from './Icon';

export function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
  className = '',
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline gap-1 text-sm font-bold text-ink">
        {label}
        {required ? (
          <span className="text-red-600" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="text-xs font-semibold text-muted">(optional)</span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-600" role="alert">
          <Icon name="alert" size={16} className="mt-0.5 shrink-0" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-xs leading-relaxed text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

/** aria props wiring a control to its Field's error/hint text. */
export function describedBy(id: string, error?: string, hasHint?: boolean) {
  return {
    'aria-invalid': error ? (true as const) : undefined,
    'aria-describedby': error ? `${id}-error` : hasHint ? `${id}-hint` : undefined,
  };
}

export function FormSection({ title, step, children }: { title: string; step: number; children: ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-6 first:border-t-0 first:pt-0">
      <legend className="mb-5 flex items-center gap-3 text-lg font-extrabold text-ink">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-50 text-sm font-extrabold text-brand">{step}</span>
        {title}
      </legend>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}
