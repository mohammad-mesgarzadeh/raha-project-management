import { ArrowRight, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('صفحه پیدا نشد')

  return (
    <div className="flex min-h-[60svh] items-center justify-center py-10">
      <div className="w-full max-w-lg text-center">
        <div className="relative mx-auto mb-6 flex size-20 items-center justify-center rounded-[24px] border border-line bg-surface shadow-card">
          <Compass size={30} className="text-brand" strokeWidth={1.5} aria-hidden="true" />
          <span className="absolute -left-2 -top-2 flex size-8 items-center justify-center rounded-xl border border-[#eadfc9] bg-[#fbf3e5] text-[9px] font-bold text-[#a1733b]">
            ۴۰۴
          </span>
        </div>
        <p className="text-[10px] font-medium tracking-wide text-muted-soft">مسیر ناشناخته</p>
        <h1 className="mt-2 text-[26px] font-bold tracking-tight text-ink sm:text-[30px]">
          این صفحه پیدا نشد
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-[11px] leading-7 text-muted">
          شاید نشانی را اشتباه وارد کرده‌اید یا این صفحه جابه‌جا شده است. به داشبورد
          برگردید و مسیر خود را از نو انتخاب کنید.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row">
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-medium text-white shadow-[0_8px_20px_-10px_rgba(16,105,84,0.55)] transition-colors hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 focus-visible:ring-offset-2"
          >
            <ArrowRight size={16} aria-hidden="true" />
            بازگشت به داشبورد
          </Link>
          <Link
            to="/projects"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-line bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25"
          >
            مشاهده پروژه‌ها
          </Link>
        </div>
      </div>
    </div>
  )
}
