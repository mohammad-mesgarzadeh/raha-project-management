import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'

interface AppErrorBoundaryProps {
  children: ReactNode
}

interface AppErrorBoundaryState {
  hasError: boolean
}

export class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error('خطای پیش‌بینی‌نشده در برنامه:', error, info)
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <main
        dir="rtl"
        className="flex min-h-svh items-center justify-center bg-canvas px-6 font-sans text-ink"
      >
        <div className="w-full max-w-md rounded-[28px] border border-line bg-surface p-8 text-center shadow-card">
          <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-danger-soft text-danger">
            <AlertTriangle size={24} aria-hidden="true" />
          </div>
          <h1 className="text-xl font-semibold">مشکلی پیش آمد</h1>
          <p className="mt-2 text-sm leading-7 text-muted">
            متأسفانه نمایش این بخش با خطا روبه‌رو شد. داده‌های ذخیره‌شده شما در
            مرورگر باقی می‌مانند.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-medium text-white transition-colors hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 focus-visible:ring-offset-2"
          >
            <RotateCcw size={16} aria-hidden="true" />
            بارگذاری مجدد
          </button>
        </div>
      </main>
    )
  }
}
