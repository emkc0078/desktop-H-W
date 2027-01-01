import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { useT } from '@/context/LocaleContext';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/45 focus-visible:ring-offset-1 dark:focus-visible:ring-offset-gray-950';

const controlBase = `rounded-xl border border-gray-200/95 bg-white px-3.5 py-2 text-sm text-text-primary shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition duration-150 placeholder:text-text-muted/80 hover:border-gray-300 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20 dark:border-gray-700/90 dark:bg-gray-900/90 dark:text-gray-100 dark:placeholder:text-gray-500 dark:hover:border-gray-600 dark:focus:border-brand-primary dark:focus:ring-brand-primary/25 ${focusRing}`;
/** Full-width controls for stacked form fields (inputs/textareas). */
const controlBlock = `w-full ${controlBase}`;
/** Compact controls for toolbars — avoid w-full so flex selects don't overlap each other. */
const controlInline = `max-w-full ${controlBase}`;

export function Card({
  children,
  className = '',
  title,
  description,
  actions,
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  /** When false, omit default padding (for flush tables). */
  padded?: boolean;
}) {
  const hasHeader = title != null || description != null || actions != null;
  return (
    <div
      className={`rounded-2xl border border-gray-200/80 bg-white/95 shadow-[0_1px_3px_rgba(16,24,40,0.05),0_1px_2px_rgba(16,24,40,0.03)] backdrop-blur-sm transition-shadow dark:border-gray-800/90 dark:bg-gray-900/85 dark:shadow-[0_1px_3px_rgba(0,0,0,0.35)] ${className}`}
    >
      {hasHeader ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100/90 px-5 py-4 dark:border-gray-800/90 sm:px-6">
          <div className="min-w-0">
            {title != null ? (
              <h2 className="text-[15px] font-semibold tracking-tight text-text-primary dark:text-gray-50 sm:text-base">
                {title}
              </h2>
            ) : null}
            {description != null ? (
              <p className="mt-0.5 text-xs text-text-muted dark:text-gray-400 sm:text-sm">
                {description}
              </p>
            ) : null}
          </div>
          {actions != null ? (
            <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
          ) : null}
        </div>
      ) : null}
      <div className={padded ? 'p-5 sm:p-6' : ''}>{children}</div>
    </div>
  );
}

export function PageHeader({
  title,
  description,
  actions,
  className = '',
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-3 ${className}`}>
      <div className="min-w-0">
        <h1 className="text-lg font-bold tracking-tight text-text-primary dark:text-gray-50 sm:text-xl">
          {title}
        </h1>
        {description != null ? (
          <p className="mt-0.5 text-xs text-text-muted dark:text-gray-400 sm:text-sm">
            {description}
          </p>
        ) : null}
      </div>
      {actions != null ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}

export function Toolbar({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2.5 rounded-xl border border-gray-200/75 bg-gray-50/85 p-3 dark:border-gray-800 dark:bg-gray-950/60 sm:gap-3 ${className}`}
    >
      {children}
    </div>
  );
}

export function Btn({
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}) {
  const v =
    variant === 'primary'
      ? 'bg-gradient-to-b from-brand-primary to-brand-primaryDark text-white shadow-sm shadow-brand-primary/20 hover:brightness-105'
      : variant === 'secondary'
        ? 'border border-gray-200/95 bg-white text-gray-800 shadow-[0_1px_2px_rgba(16,24,40,0.04)] hover:border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800/90 dark:text-gray-100 dark:hover:border-gray-600 dark:hover:bg-gray-700/90'
        : variant === 'success'
          ? 'bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-sm shadow-emerald-600/20 hover:brightness-105'
          : variant === 'warning'
            ? 'bg-gradient-to-b from-amber-400 to-amber-500 text-gray-950 shadow-sm shadow-amber-500/20 hover:brightness-105'
            : variant === 'danger'
              ? 'bg-gradient-to-b from-red-500 to-red-600 text-white shadow-sm shadow-red-600/20 hover:brightness-105'
              : variant === 'ghost'
                ? 'bg-transparent text-text-secondary hover:bg-gray-100/90 hover:text-text-primary dark:text-gray-300 dark:hover:bg-gray-800/90 dark:hover:text-white'
                : 'bg-gradient-to-b from-sky-500 to-sky-600 text-white shadow-sm shadow-sky-600/20 hover:brightness-105';
  const s =
    size === 'sm'
      ? 'rounded-lg px-2.5 py-1.5 text-xs'
      : size === 'lg'
        ? 'rounded-xl px-4 py-2.5 text-sm'
        : 'rounded-xl px-3.5 py-2 text-sm';
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-1.5 font-medium transition-all duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${focusRing} ${v} ${s} ${className}`}
      {...props}
    />
  );
}

export function MessageBanner({
  text,
  type,
  onDismiss,
}: {
  text: string;
  type: 'success' | 'error' | 'info';
  onDismiss?: () => void;
}) {
  const t = useT();
  const styles =
    type === 'success'
      ? 'border-emerald-500/30 bg-emerald-600 text-white shadow-emerald-900/25'
      : type === 'error'
        ? 'border-red-500/30 bg-red-600 text-white shadow-red-900/25'
        : 'border-sky-500/30 bg-sky-600 text-white shadow-sky-900/25';
  if (!text) return null;
  return (
    <div
      className={`admin-animate-in fixed bottom-6 left-1/2 z-50 max-w-lg -translate-x-1/2 rounded-2xl border px-4 py-3 text-sm font-medium shadow-xl backdrop-blur-md ${styles}`}
      role="status"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-white/90" aria-hidden />
          <span>{text}</span>
        </div>
        {onDismiss && (
          <button
            type="button"
            className="shrink-0 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold hover:bg-white/25"
            onClick={onDismiss}
          >
            {t('common.dismiss')}
          </button>
        )}
      </div>
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  wide,
  maxWidthClass,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
  /** Overrides default max-width when set (e.g. max-w-5xl). */
  maxWidthClass?: string;
}) {
  if (!open) return null;
  const widthClass = maxWidthClass ?? (wide ? 'max-w-3xl' : 'max-w-lg');
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`admin-animate-in max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-gray-200/80 bg-white shadow-2xl dark:border-gray-800 dark:bg-gray-900 ${widthClass}`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-gray-100 bg-white/95 px-6 py-4 backdrop-blur dark:border-gray-800 dark:bg-gray-900/95">
          <h3 className="text-base font-semibold tracking-tight text-text-primary dark:text-gray-50 sm:text-lg">
            {title}
          </h3>
          <button
            type="button"
            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl text-lg leading-none text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800 dark:hover:text-gray-200 ${focusRing}`}
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

export function Field({
  label,
  children,
  className = '',
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block text-sm ${className}`}>
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-text-muted dark:text-gray-400">
        {label}
      </span>
      <div className="[&_input]:w-full [&_select]:w-full [&_textarea]:w-full">{children}</div>
    </label>
  );
}

export function Input({
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`${controlBlock} ${className}`} {...props} />;
}

export function Select({
  className = '',
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  // Prefer inline sizing so toolbar/pagination selects remain clickable (w-full
  // inside flex rows stretches each select to the full row and blocks siblings).
  const fullWidth = /(?:^|\s)w-full(?:\s|$)/.test(className);
  return (
    <select
      className={`${fullWidth ? controlBlock : controlInline} ${className}`}
      {...props}
    />
  );
}

export function TextArea({
  className = '',
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`${controlBlock} ${className}`} {...props} />;
}

/** Shared table header cell classes (logical start alignment for LTR/RTL). */
export const tableHeadClass =
  'sticky top-0 z-[1] bg-gray-50/95 px-3.5 py-3 text-start text-[11px] font-semibold uppercase tracking-wider text-text-muted backdrop-blur dark:bg-gray-950/95 dark:text-gray-400';

/** Shared table body cell classes. */
export const tableCellClass = 'min-w-0 px-3.5 py-3 text-start align-top text-sm';

/** Compact chip/button used in dense action columns. */
export const actionChipClass =
  'inline-flex items-center rounded-lg border border-gray-200/90 bg-white px-2.5 py-1 text-xs font-medium text-text-secondary shadow-[0_1px_2px_rgba(16,24,40,0.03)] transition hover:border-brand-primary/45 hover:bg-brand-secondary/45 hover:text-brand-primaryDark dark:border-gray-700 dark:bg-gray-800/90 dark:text-gray-200 dark:hover:border-brand-primary/50 dark:hover:bg-gray-700';

export function StatusPill({
  children,
  tone = 'neutral',
  className = '',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info';
  className?: string;
}) {
  const tones = {
    neutral:
      'bg-gray-100 text-gray-700 ring-1 ring-inset ring-gray-200/80 dark:bg-gray-800 dark:text-gray-200 dark:ring-gray-700',
    success:
      'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-800/70',
    warning:
      'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200/80 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-800/70',
    danger:
      'bg-red-50 text-red-700 ring-1 ring-inset ring-red-200/80 dark:bg-red-950/50 dark:text-red-300 dark:ring-red-800/70',
    info: 'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200/80 dark:bg-sky-950/50 dark:text-sky-300 dark:ring-sky-800/70',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function TableShell({
  children,
  className = '',
  colWidths,
  minWidth,
}: HTMLAttributes<HTMLDivElement> & { colWidths?: string[]; minWidth?: number | string }) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-gray-200/85 bg-white dark:border-gray-800 dark:bg-gray-900/60 ${
        minWidth != null ? 'overflow-x-auto' : 'overflow-x-hidden'
      } ${className}`}
    >
      <table
        className="admin-data-table w-full border-collapse text-sm"
        style={minWidth != null ? { minWidth } : undefined}
      >
        {colWidths?.length ? (
          <colgroup>
            {colWidths.map((width, i) => (
              <col key={i} style={{ width }} />
            ))}
          </colgroup>
        ) : null}
        {children}
      </table>
    </div>
  );
}
