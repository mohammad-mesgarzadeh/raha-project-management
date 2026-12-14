import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  getButtonClassName,
  type ButtonSize,
  type ButtonVariant,
} from './Button'

interface LinkButtonProps {
  to: string
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  className?: string
  ariaLabel?: string
  fullWidth?: boolean
}

export function LinkButton({
  to,
  children,
  variant = 'primary',
  size = 'md',
  leadingIcon,
  trailingIcon,
  className,
  ariaLabel,
  fullWidth = false,
}: LinkButtonProps) {
  return (
    <Link
      to={to}
      aria-label={ariaLabel}
      className={getButtonClassName({ variant, size, className, fullWidth })}
    >
      {leadingIcon}
      {children}
      {trailingIcon}
    </Link>
  )
}
