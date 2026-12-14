import { ChevronDown } from 'lucide-react'
import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/utils/cn'

const fieldBase =
  'h-11 w-full rounded-xl border bg-surface px-3.5 text-sm text-ink outline-none transition-all duration-200 placeholder:text-muted-soft/70 focus:border-brand/45 focus:ring-4 focus:ring-brand/[0.07] disabled:cursor-not-allowed disabled:bg-canvas'

interface LabelBlockProps {
  htmlFor: string
  label?: string
  hint?: string
  error?: string
  children: ReactNode
  className?: string
}

function FieldShell({ htmlFor, label, hint, error, children, className }: LabelBlockProps) {
  const message = error ?? hint
  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label htmlFor={htmlFor} className="block text-[13px] font-medium text-ink-soft">
          {label}
        </label>
      )}
      {children}
      {message && (
        <p
          id={`${htmlFor}-message`}
          className={cn('text-[11px] leading-5', error ? 'text-danger' : 'text-muted-soft')}
        >
          {message}
        </p>
      )}
    </div>
  )
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
  error?: string
  leadingIcon?: ReactNode
  containerClassName?: string
}

export function Input({
  label,
  hint,
  error,
  leadingIcon,
  className,
  containerClassName,
  id,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = error || hint ? `${inputId}-message` : undefined

  return (
    <FieldShell
      htmlFor={inputId}
      label={label}
      hint={hint}
      error={error}
      className={containerClassName}
    >
      <div className="relative">
        {leadingIcon && (
          <span className="pointer-events-none absolute inset-y-0 start-3.5 flex items-center text-muted-soft">
            {leadingIcon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={messageId}
          className={cn(
            fieldBase,
            error ? 'border-danger/50' : 'border-line',
            leadingIcon ? 'ps-10' : undefined,
            className,
          )}
          {...props}
        />
      </div>
    </FieldShell>
  )
}

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  hint?: string
  error?: string
  containerClassName?: string
}

export function Textarea({
  label,
  hint,
  error,
  className,
  containerClassName,
  id,
  ...props
}: TextareaProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const messageId = error || hint ? `${fieldId}-message` : undefined

  return (
    <FieldShell
      htmlFor={fieldId}
      label={label}
      hint={hint}
      error={error}
      className={containerClassName}
    >
      <textarea
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={messageId}
        className={cn(
          fieldBase,
          'h-auto min-h-24 resize-y py-3 leading-7',
          error ? 'border-danger/50' : 'border-line',
          className,
        )}
        {...props}
      />
    </FieldShell>
  )
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  hint?: string
  error?: string
  containerClassName?: string
  children: ReactNode
}

export function Select({
  label,
  hint,
  error,
  className,
  containerClassName,
  id,
  children,
  ...props
}: SelectProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const messageId = error || hint ? `${selectId}-message` : undefined

  return (
    <FieldShell
      htmlFor={selectId}
      label={label}
      hint={hint}
      error={error}
      className={containerClassName}
    >
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={messageId}
          className={cn(
            fieldBase,
            'cursor-pointer appearance-none pe-10',
            error ? 'border-danger/50' : 'border-line',
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute inset-y-0 end-3.5 my-auto text-muted-soft"
          aria-hidden="true"
        />
      </div>
    </FieldShell>
  )
}

interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  description?: string
  disabled?: boolean
}

export function Toggle({ checked, onChange, label, description, disabled }: ToggleProps) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-start justify-between gap-6',
        disabled && 'cursor-not-allowed opacity-60',
      )}
    >
      <span className="space-y-1">
        <span className="block text-sm font-medium text-ink">{label}</span>
        {description && (
          <span className="block max-w-md text-xs leading-6 text-muted">{description}</span>
        )}
      </span>
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          disabled={disabled}
        />
        <span
          aria-hidden="true"
          className={cn(
            'relative h-6 w-11 rounded-full bg-stone-200 transition-colors duration-200',
            'peer-checked:bg-brand peer-focus-visible:ring-4 peer-focus-visible:ring-brand/15',
            'after:absolute after:start-1 after:top-1 after:size-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:duration-200',
            'peer-checked:after:translate-x-[-20px]',
          )}
        />
      </span>
    </label>
  )
}
