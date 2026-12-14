import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import { useEffect } from 'react'
import type { ToastKind, ToastMessage } from '@/types'
import { cn } from '@/utils/cn'

interface ToastViewportProps {
  toasts: ToastMessage[]
  onDismiss: (id: string) => void
}

const toastStyles: Record<ToastKind, { icon: typeof CheckCircle2; className: string }> = {
  success: {
    icon: CheckCircle2,
    className: 'border-[#cfe5da] bg-[#f4faf6] text-[#2a6852]',
  },
  error: {
    icon: AlertCircle,
    className: 'border-[#f0d4ce] bg-[#fff7f5] text-[#9b493b]',
  },
  info: {
    icon: Info,
    className: 'border-[#d7e5ee] bg-[#f5fafd] text-[#346c88]',
  },
}

interface ToastCardProps {
  toast: ToastMessage
  onDismiss: (id: string) => void
}

function ToastCard({ toast, onDismiss }: ToastCardProps) {
  const { icon: Icon, className } = toastStyles[toast.kind]

  useEffect(() => {
    const timeout = window.setTimeout(() => onDismiss(toast.id), 4_200)
    return () => window.clearTimeout(timeout)
  }, [onDismiss, toast.id])

  return (
    <div
      role="status"
      className={cn(
        'toast-enter flex w-full max-w-sm items-center gap-3 rounded-2xl border px-4 py-3.5 shadow-[0_18px_40px_-18px_rgba(24,45,37,0.35)] backdrop-blur-sm',
        className,
      )}
    >
      <Icon size={18} className="shrink-0" aria-hidden="true" />
      <p className="flex-1 text-xs font-medium leading-6">{toast.message}</p>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg opacity-60 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
        aria-label="بستن پیام"
      >
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  )
}

export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-4 bottom-5 z-[120] flex flex-col items-center gap-2 sm:bottom-6"
    >
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto w-full max-w-sm">
          <ToastCard toast={toast} onDismiss={onDismiss} />
        </div>
      ))}
    </div>
  )
}
