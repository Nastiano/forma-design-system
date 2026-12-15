/**
 * Forma — fifteen accessible React components built on design tokens (CSS variables).
 * Every colour comes from a token, so light and dark themes need no component changes.
 */
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react'
import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react'

const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ')

/* 1. Button */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type Size = 'sm' | 'md' | 'lg'
const buttonVariant: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-strong',
  secondary: 'border border-line bg-surface text-ink hover:border-ink/40',
  ghost: 'text-ink hover:bg-surface',
  danger: 'bg-danger text-danger-ink hover:brightness-95',
}
const buttonSize: Record<Size, string> = { sm: 'h-8 px-3 text-sm', md: 'h-10 px-4 text-[15px]', lg: 'h-12 px-5 text-base' }

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  disabled,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: Size; loading?: boolean }) {
  return (
    <button
      type="button"
      {...rest}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        buttonVariant[variant],
        buttonSize[size],
        className,
      )}
    >
      {loading && <span className="size-4 motion-safe:animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden />}
      {children}
    </button>
  )
}

/* 2. IconButton — an icon needs a text label for screen readers. */
export function IconButton({ label, icon, size = 'md', variant = 'ghost', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; icon: ReactNode; size?: Size; variant?: ButtonVariant }) {
  const box = { sm: 'size-8', md: 'size-10', lg: 'size-12' }[size]
  return (
    <button type="button" aria-label={label} title={label} {...rest} className={cx('inline-grid place-items-center rounded-md transition-colors disabled:opacity-50', buttonVariant[variant], box)}>
      {icon}
    </button>
  )
}

/* Shared field frame: label, hint and error wired with aria. */
function useField(error?: string, hint?: string) {
  const id = useId()
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return { id, describedBy }
}
function FieldFrame({ id, label, hint, error, required, children }: { id: string; label: string; hint?: string; error?: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required && <span className="text-danger" aria-hidden> *</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="inline-flex items-center gap-1.5 text-sm font-medium text-danger">
          <XCircle className="size-4" aria-hidden />
          {error}
        </p>
      )}
    </div>
  )
}
const control = 'w-full rounded-md border border-line bg-bg text-ink placeholder:text-muted/80 aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-60'

/* 3. TextField */
export function TextField({ label, hint, error, size = 'md', ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & { label: string; hint?: string; error?: string; size?: Size }) {
  const { id, describedBy } = useField(error, hint)
  const height = { sm: 'h-8 px-2.5 text-sm', md: 'h-10 px-3', lg: 'h-12 px-3.5 text-base' }[size]
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error} required={rest.required}>
      <input id={id} {...rest} aria-invalid={error ? true : undefined} aria-describedby={describedBy} className={cx(control, height)} />
    </FieldFrame>
  )
}

/* 4. Textarea with a live character count */
export function Textarea({ label, hint, error, maxLength, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; hint?: string; error?: string }) {
  const { id, describedBy } = useField(error, hint)
  const [count, setCount] = useState(String(rest.defaultValue ?? rest.value ?? '').length)
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error} required={rest.required}>
      <textarea
        id={id}
        rows={3}
        maxLength={maxLength}
        {...rest}
        onChange={(e) => (setCount(e.target.value.length), rest.onChange?.(e))}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cx(control, 'px-3 py-2')}
      />
      {maxLength && <p className="justify-self-end text-xs text-muted tabular-nums">{`${count} / ${maxLength}`}</p>}
    </FieldFrame>
  )
}

/* 5. Select — the native element, styled: keyboard and screen-reader support for free. */
export function Select({ label, hint, error, options, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; hint?: string; error?: string; options: Array<{ value: string; label: string }> }) {
  const { id, describedBy } = useField(error, hint)
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error} required={rest.required}>
      <select id={id} {...rest} aria-invalid={error ? true : undefined} aria-describedby={describedBy} className={cx(control, 'h-10 px-3')}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldFrame>
  )
}

/* 6. Checkbox */
export function Checkbox({ label, description, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string; description?: string }) {
  const id = useId()
  return (
    <div className="flex gap-2.5">
      <input id={id} type="checkbox" {...rest} aria-describedby={description ? `${id}-d` : undefined} className="mt-0.5 size-4.5 shrink-0 accent-accent disabled:opacity-50" />
      <div className="grid gap-0.5">
        <label htmlFor={id} className="font-medium text-ink">
          {label}
        </label>
        {description && (
          <p id={`${id}-d`} className="text-sm text-muted">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}

/* 7. Switch — a button with role="switch" for settings that apply at once. */
export function Switch({ label, checked, onChange, disabled }: { label: string; checked: boolean; onChange: (next: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-3 rounded-md text-ink disabled:opacity-50"
    >
      <span className={cx('relative h-6 w-10 rounded-full transition-colors', checked ? 'bg-accent' : 'bg-line')} aria-hidden>
        <span className={cx('absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform', checked && 'translate-x-4')} />
      </span>
      <span className="font-medium">{label}</span>
    </button>
  )
}

/* 8. RadioGroup — native radios in a fieldset; arrow keys move between options. */
export function RadioGroup({ legend, options, value, onChange, inline = false }: { legend: string; options: Array<{ value: string; label: string }>; value: string; onChange: (v: string) => void; inline?: boolean }) {
  const name = useId()
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-1 text-sm font-semibold text-ink">{legend}</legend>
      <div className={cx('flex gap-x-5 gap-y-2', inline ? 'flex-wrap' : 'flex-col')}>
        {options.map((o) => (
          <label key={o.value} className="inline-flex items-center gap-2 text-ink">
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="size-4.5 accent-accent" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/* 9. Badge */
export type Tone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'
const badgeTone: Record<Tone, string> = {
  neutral: 'bg-surface text-ink border-line',
  accent: 'bg-accent-soft text-accent-text border-transparent',
  success: 'bg-success-soft text-success border-transparent',
  warning: 'bg-warning-soft text-warning border-transparent',
  danger: 'bg-danger-soft text-danger border-transparent',
}
export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cx('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold', badgeTone[tone])}>{children}</span>
}

/* 10. Alert — status messages carry an icon and a title, never colour alone. */
const alertIcon = { accent: Info, success: CheckCircle2, warning: AlertTriangle, danger: XCircle } as const
export function Alert({ tone = 'accent', title, children, onDismiss, dismissLabel = 'Dismiss' }: { tone?: keyof typeof alertIcon; title: string; children?: ReactNode; onDismiss?: () => void; dismissLabel?: string }) {
  const Icon = alertIcon[tone]
  const urgent = tone === 'danger' || tone === 'warning'
  return (
    <div role={urgent ? 'alert' : 'status'} className={cx('flex gap-3 rounded-lg border p-4', badgeTone[tone])}>
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div className="grid flex-1 gap-1 text-ink">
        <p className="font-semibold">{title}</p>
        {children && <div className="text-sm text-ink/85">{children}</div>}
      </div>
      {onDismiss && <IconButton label={dismissLabel} icon={<X className="size-4" aria-hidden />} size="sm" onClick={onDismiss} />}
    </div>
  )
}

/* 11. Card */
export function Card({ title, children, footer, elevated = false }: { title?: string; children: ReactNode; footer?: ReactNode; elevated?: boolean }) {
  return (
    <section className={cx('grid gap-3 rounded-xl border border-line bg-bg p-5 text-ink', elevated && 'shadow-[0_12px_32px_-12px_rgb(22_22_29/0.25)]')}>
      {title && <h3 className="text-lg font-semibold">{title}</h3>}
      <div className="text-[15px] text-muted">{children}</div>
      {footer && <div className="flex flex-wrap gap-2 border-t border-line pt-3">{footer}</div>}
    </section>
  )
}

/* 12. Tabs — roving focus with arrow keys, Home and End (WAI-ARIA tabs pattern). */
export function Tabs({ label, tabs }: { label: string; tabs: Array<{ id: string; label: string; content: ReactNode }> }) {
  const base = useId()
  const [active, setActive] = useState(tabs[0]?.id)
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    const last = tabs.length - 1
    const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActive(tabs[next].id)
    refs.current[next]?.focus()
  }
  return (
    <div className="grid gap-3">
      <div role="tablist" aria-label={label} className="flex gap-1 border-b border-line">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`${base}-panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={cx('-mb-px border-b-2 px-3 py-2 text-sm font-semibold', active === t.id ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink')}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`${base}-panel-${t.id}`} aria-labelledby={`${base}-tab-${t.id}`} hidden={active !== t.id} tabIndex={0} className="text-[15px] text-ink">
          {t.content}
        </div>
      ))}
    </div>
  )
}

/* 13. Dialog — native <dialog>: focus trap, Escape and inert background come from the browser. */
export function Dialog({ open, onClose, title, children, actions, closeLabel = 'Close' }: { open: boolean; onClose: () => void; title: string; children: ReactNode; actions?: ReactNode; closeLabel?: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby={titleId} className="m-auto w-[min(440px,calc(100vw-24px))] rounded-xl border border-line bg-bg p-0 text-ink shadow-2xl backdrop:bg-black/50">
      {open && (
        <div className="grid gap-4 p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 id={titleId} className="text-lg font-semibold">
              {title}
            </h2>
            <IconButton label={closeLabel} icon={<X className="size-4" aria-hidden />} size="sm" onClick={onClose} />
          </div>
          <div className="text-[15px] text-muted">{children}</div>
          {actions && <div className="flex justify-end gap-2">{actions}</div>}
        </div>
      )}
    </dialog>
  )
}

/* 14. Tooltip — shows on hover and keyboard focus, hides on Escape; text is linked with aria-describedby. */
type TriggerProps = {
  'aria-describedby'?: string
  onMouseEnter?: () => void
  onMouseLeave?: () => void
  onFocus?: () => void
  onBlur?: () => void
  onKeyDown?: (e: KeyboardEvent) => void
}
export function Tooltip({ text, children, side = 'top' }: { text: string; children: ReactElement<TriggerProps>; side?: 'top' | 'bottom' }) {
  const id = useId()
  const [shown, setShown] = useState(false)
  const trigger = cloneElement(children, {
    'aria-describedby': id,
    onMouseEnter: () => setShown(true),
    onMouseLeave: () => setShown(false),
    onFocus: () => setShown(true),
    onBlur: () => setShown(false),
    onKeyDown: (e: KeyboardEvent) => e.key === 'Escape' && setShown(false),
  })
  return (
    <span className="relative inline-flex">
      {trigger}
      <span
        id={id}
        role="tooltip"
        className={cx(
          'pointer-events-none absolute left-1/2 z-10 w-max max-w-56 -translate-x-1/2 rounded-md bg-ink px-2.5 py-1.5 text-xs font-medium text-bg transition-opacity',
          side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
          shown ? 'opacity-100' : 'opacity-0',
        )}
      >
        {text}
      </span>
    </span>
  )
}

/* 15. Progress — the native <progress>: determinate with a value, indeterminate without one. */
export function Progress({ label, value, max = 100, tone = 'accent' }: { label: string; value?: number; max?: number; tone?: 'accent' | 'success' | 'danger' }) {
  const id = useId()
  const pct = value === undefined ? undefined : Math.round((Math.min(Math.max(value, 0), max) / max) * 100)
  return (
    <div className="grid gap-1.5">
      <div className="flex justify-between text-sm">
        <label htmlFor={id} className="font-semibold text-ink">
          {label}
        </label>
        {pct !== undefined && <span className="text-muted tabular-nums">{pct}%</span>}
      </div>
      <progress id={id} max={max} value={value} className={cx('forma-progress', `forma-progress-${tone}`)}>
        {pct === undefined ? '' : `${pct}%`}
      </progress>
    </div>
  )
}
