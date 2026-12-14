import type { ProjectAccent } from '@/types'
import { cn } from '@/utils/cn'
import { ACCENT_STYLES } from '@/utils/constants'

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

interface AvatarProps {
  name: string
  accent?: ProjectAccent
  size?: AvatarSize
  presence?: 'online' | 'away' | 'offline'
  className?: string
  decorative?: boolean
}

const sizeStyles: Record<AvatarSize, string> = {
  xs: 'size-7 text-[10px]',
  sm: 'size-9 text-xs',
  md: 'size-11 text-sm',
  lg: 'size-14 text-base',
  xl: 'size-20 text-2xl',
}

const presenceStyles: Record<NonNullable<AvatarProps['presence']>, string> = {
  online: 'bg-emerald-500',
  away: 'bg-amber-400',
  offline: 'bg-stone-300',
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0]?.slice(0, 1) ?? ''
  return `${parts[0]?.slice(0, 1) ?? ''}${parts[1]?.slice(0, 1) ?? ''}`
}

export function Avatar({
  name,
  accent = 'sage',
  size = 'md',
  presence,
  className,
  decorative = false,
}: AvatarProps) {
  const accentStyle = ACCENT_STYLES[accent]

  return (
    <span
      className={cn('relative inline-flex shrink-0', className)}
      aria-hidden={decorative || undefined}
      title={decorative ? undefined : name}
    >
      <span
        className={cn(
          'inline-flex items-center justify-center rounded-[14px] border font-bold leading-none',
          'font-sans tracking-tight',
          accentStyle.soft,
          accentStyle.text,
          accentStyle.border,
          sizeStyles[size],
        )}
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : name}
      >
        {getInitials(name)}
      </span>
      {presence && (
        <span
          className={cn(
            'absolute -bottom-0.5 -left-0.5 size-2.5 rounded-full border-2 border-surface',
            presenceStyles[presence],
          )}
          aria-label={`وضعیت: ${presence === 'online' ? 'آنلاین' : presence === 'away' ? 'دور از دسترس' : 'آفلاین'}`}
          role="status"
        />
      )}
    </span>
  )
}

interface AvatarGroupProps {
  people: Array<{ id: string; name: string; accent: ProjectAccent }>
  max?: number
  size?: AvatarSize
}

export function AvatarGroup({ people, max = 3, size = 'sm' }: AvatarGroupProps) {
  const visible = people.slice(0, max)
  const remaining = people.length - visible.length

  return (
    <div className="avatar-stack flex items-center" aria-label={`${people.length} عضو`}>
      {visible.map((person) => (
        <Avatar
          key={person.id}
          name={person.name}
          accent={person.accent}
          size={size}
          decorative
        />
      ))}
      {remaining > 0 && (
        <span
          className={cn(
            'inline-flex items-center justify-center rounded-[14px] border border-line bg-canvas text-[10px] font-bold text-muted',
            sizeStyles[size],
          )}
          title={`${remaining} عضو دیگر`}
        >
          +{remaining}
        </span>
      )}
    </div>
  )
}
