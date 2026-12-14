import { ArrowDownLeft, ArrowUpLeft, type LucideIcon } from 'lucide-react'
import { cn } from '@/utils/cn'

type StatTone = 'sage' | 'amber' | 'sky' | 'violet'

interface StatCardProps {
  label: string
  value: string
  note: string
  icon: LucideIcon
  tone: StatTone
  trend?: {
    value: string
    direction: 'up' | 'down'
  }
}

const toneStyles: Record<StatTone, { icon: string; glow: string }> = {
  sage: {
    icon: 'bg-[#e9f3ed] text-[#2d6e57] border-[#d9e9e0]',
    glow: 'bg-[#dfeee5]',
  },
  amber: {
    icon: 'bg-[#fbf2e2] text-[#9a6a2f] border-[#f0e2c9]',
    glow: 'bg-[#f5e8d0]',
  },
  sky: {
    icon: 'bg-[#eaf2f8] text-[#39708d] border-[#d9e8f1]',
    glow: 'bg-[#e0edf4]',
  },
  violet: {
    icon: 'bg-[#efecf7] text-[#66558f] border-[#e2dcef]',
    glow: 'bg-[#e8e2f2]',
  },
}

export function StatCard({
  label,
  value,
  note,
  icon: Icon,
  tone,
  trend,
}: StatCardProps) {
  const styles = toneStyles[tone]
  const TrendIcon = trend?.direction === 'down' ? ArrowDownLeft : ArrowUpLeft

  return (
    <article className="surface-card group relative overflow-hidden p-5">
      <span
        className={cn(
          'pointer-events-none absolute -left-9 -top-10 size-24 rounded-full opacity-35 blur-3xl transition-opacity duration-500 group-hover:opacity-60',
          styles.glow,
        )}
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium text-muted">{label}</p>
          <div className="mt-2.5">
            <span className="text-[27px] font-bold leading-none tracking-[-0.03em] text-ink">
              {value}
            </span>
          </div>
        </div>
        <span
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-[13px] border',
            styles.icon,
          )}
        >
          <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>

      <div className="relative mt-4 flex items-center gap-1.5 border-t border-line/65 pt-3">
        {trend && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[9px] font-semibold',
              trend.direction === 'up'
                ? 'bg-[#e9f3ed] text-[#2d6e57]'
                : 'bg-[#f9eae6] text-[#ad4e3f]',
            )}
          >
            <TrendIcon size={10} aria-hidden="true" />
            {trend.value}
          </span>
        )}
        <span className="text-[9px] leading-5 text-muted-soft">{note}</span>
      </div>
    </article>
  )
}
