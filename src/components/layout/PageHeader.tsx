import type { ReactNode } from 'react'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { cn } from '@/utils/cn'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  actions?: ReactNode
  className?: string
  documentTitle?: string
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
  documentTitle,
}: PageHeaderProps) {
  useDocumentTitle(documentTitle ?? title)

  return (
    <header
      className={cn(
        'flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        {eyebrow && (
          <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-medium text-muted">
            <span className="inline-block size-1.5 rounded-full bg-[#d3a873]" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h1 className="text-balance text-[26px] font-bold leading-[1.35] tracking-[-0.025em] text-ink sm:text-[30px]">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 max-w-2xl text-xs leading-6 text-muted sm:text-[13px]">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div>
      )}
    </header>
  )
}
