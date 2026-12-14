import { cn } from '@/utils/cn'

interface ProgressProps {
  value: number
  className?: string
  barClassName?: string
  label?: string
}

export function Progress({ value, className, barClassName, label }: ProgressProps) {
  const safeValue = Math.min(100, Math.max(0, value))

  return (
    <div
      className={cn('h-2 overflow-hidden rounded-full bg-[#edf0ea]', className)}
      role="progressbar"
      aria-valuenow={safeValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? 'میزان پیشرفت'}
    >
      <div
        className={cn(
          'h-full rounded-full bg-gradient-to-l from-[#79b49e] to-brand transition-[width] duration-700 ease-out',
          barClassName,
        )}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  )
}
