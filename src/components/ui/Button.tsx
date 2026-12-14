import { Loader2 } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'soft' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  fullWidth?: boolean
}

export const buttonVariantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white shadow-[0_8px_20px_-10px_rgba(16,105,84,0.55)] hover:bg-brand-dark active:scale-[0.98]',
  secondary:
    'border border-line bg-surface text-ink shadow-[0_1px_2px_rgba(23,34,30,0.04)] hover:border-line-strong hover:bg-canvas active:scale-[0.98]',
  ghost: 'text-muted hover:bg-canvas hover:text-ink',
  soft: 'bg-brand-soft text-brand hover:bg-brand-soft-strong',
  danger: 'bg-danger-soft text-danger hover:bg-danger hover:text-white',
}

export const buttonSizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 gap-1.5 rounded-xl px-3 text-[13px]',
  md: 'h-11 gap-2 rounded-xl px-4 text-sm',
  lg: 'h-12 gap-2 rounded-[14px] px-5 text-sm',
}

interface GetButtonClassNameOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
}

export function getButtonClassName({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
}: GetButtonClassNameOptions = {}): string {
  return cn(
    'inline-flex shrink-0 items-center justify-center font-medium outline-none transition-all duration-200',
    'focus-visible:ring-2 focus-visible:ring-brand/30 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
    buttonVariantStyles[variant],
    buttonSizeStyles[size],
    fullWidth && 'w-full',
    className,
  )
}

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leadingIcon,
  trailingIcon,
  fullWidth = false,
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(
        getButtonClassName({ variant, size, fullWidth, className }),
        'disabled:pointer-events-none disabled:opacity-55',
      )}
      {...props}
    >
      {isLoading ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : leadingIcon}
      {children}
      {!isLoading && trailingIcon}
    </button>
  )
}
