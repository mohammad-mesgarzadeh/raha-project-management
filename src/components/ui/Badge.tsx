import type { ReactNode } from 'react'
import type { BadgeTone } from '@/types'
import { cn } from '@/utils/cn'

interface BadgeProps {
  children: ReactNode
  tone?: BadgeTone
  dot?: boolean
  className?: string
}

const toneStyles: Record<BadgeTone, string> = {
  success: 'bg-[#e7f2ec] text-[#246c52]',
  warning: 'bg-[#fbf1df] text-[#916327]',
  info: 'bg-[#e8f1f7] text-[#316a89]',
  neutral: 'bg-stone-100 text-stone-600',
  danger: 'bg-[#f9e9e6] text-[#a34c3e]',
  violet: 'bg-[#eeebf7] text-[#65538e]',
}

const dotStyles: Record<BadgeTone, string> = {
  success: 'bg-[#3b8b6e]',
  warning: 'bg-[#c38b3d]',
  info: 'bg-[#4b8ca9]',
  neutral: 'bg-stone-400',
  danger: 'bg-[#c26454]',
  violet: 'bg-[#806bae]',
}

export function Badge({ children, tone = 'neutral', dot = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold leading-5',
        toneStyles[tone],
        className,
      )}
    >
      {dot && (
        <span
          className={cn('size-1.5 rounded-full', dotStyles[tone])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
}
