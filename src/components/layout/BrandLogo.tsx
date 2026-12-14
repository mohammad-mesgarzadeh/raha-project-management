import { Link } from 'react-router-dom'
import brandMark from '@/assets/brand-mark.svg'
import { cn } from '@/utils/cn'

interface BrandLogoProps {
  onDark?: boolean
  compact?: boolean
  linked?: boolean
}

function BrandMark({ compact }: { compact: boolean }) {
  return (
    <span
      className={cn(
        'relative flex shrink-0 items-center justify-center rounded-[13px] bg-[#d9eee4] text-[#14352b] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]',
        compact ? 'size-9' : 'size-10',
      )}
      aria-hidden="true"
    >
      <img
        src={brandMark}
        alt=""
        width="28"
        height="28"
        className={compact ? 'size-[22px]' : 'size-6'}
      />
    </span>
  )
}

export function BrandLogo({ onDark = false, compact = false, linked = false }: BrandLogoProps) {
  const content = (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark compact={compact} />
      <span className="flex flex-col">
        <span
          className={cn(
            'text-[21px] font-extrabold leading-6 tracking-tight',
            onDark ? 'text-white' : 'text-ink',
          )}
        >
          رها
        </span>
        <span
          className={cn(
            'mt-0.5 text-[9px] font-medium tracking-[0.08em]',
            onDark ? 'text-white/45' : 'text-muted-soft',
          )}
        >
          فضای کاری تیم
        </span>
      </span>
    </span>
  )

  if (linked) {
    return (
      <Link
        to="/"
        aria-label="رها، بازگشت به داشبورد"
        className="inline-flex rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
      >
        {content}
      </Link>
    )
  }

  return content
}
