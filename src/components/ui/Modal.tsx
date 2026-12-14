import { X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useId, type ReactNode } from 'react'
import { useDialogFocus } from '@/hooks/useDialogFocus'
import { cn } from '@/utils/cn'

type ModalSize = 'sm' | 'md' | 'lg'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  size?: ModalSize
  className?: string
}

const sizeStyles: Record<ModalSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-3xl',
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  size = 'md',
  className,
}: ModalProps) {
  const titleId = useId()
  const descriptionId = useId()
  const containerRef = useDialogFocus<HTMLDivElement>(open, onClose)

  if (!open) return null

  return createPortal(
    <div
      className="modal-backdrop fixed inset-0 z-[90] flex items-end justify-center bg-[#0b1b16]/45 p-0 backdrop-blur-[6px] sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={cn(
          'modal-panel flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[28px] border border-line bg-surface shadow-[0_32px_90px_-24px_rgba(10,31,25,0.35)] outline-none sm:max-h-[calc(100svh-3rem)] sm:rounded-[24px]',
          sizeStyles[size],
          className,
        )}
      >
        <header className="flex items-start justify-between gap-4 border-b border-line/80 px-5 py-5 sm:px-6">
          <div className="space-y-1">
            <h2 id={titleId} className="text-lg font-semibold tracking-tight text-ink">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="text-xs leading-6 text-muted">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>
        <div className="scrollbar-none overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
