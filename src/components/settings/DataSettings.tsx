import { Database, Download, FolderKanban, ListChecks, Trash2, UsersRound } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { useToast } from '@/hooks/useToast'
import { useWorkspace } from '@/hooks/useWorkspace'
import { faNum } from '@/utils/date'
import { downloadTasksCsv } from '@/utils/export'

export function DataSettings() {
  const { projects, tasks, members, resetWorkspace } = useWorkspace()
  const { showToast } = useToast()
  const [resetOpen, setResetOpen] = useState(false)

  const handleExport = () => {
    downloadTasksCsv(tasks, projects, members)
    showToast('فایل CSV وظایف آماده دانلود شد.')
  }

  const handleReset = () => {
    resetWorkspace()
    showToast('داده‌های نمونه بازنشانی شدند.', 'info')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-2xl border border-line/85 bg-canvas/35 p-4">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#efecf7] text-[#65538e]">
          <Database size={16} aria-hidden="true" />
        </span>
        <div>
          <p className="text-[11px] font-medium text-ink">فضای داده‌ی محلی</p>
          <p className="mt-1 text-[10px] leading-6 text-muted">
            پروژه‌ها، وظایف، اعضا و تنظیمات در حافظه‌ی مرورگر شما ذخیره می‌شوند و
            به سرور ارسال نمی‌شوند.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-line/80 bg-canvas/35 p-3.5">
          <FolderKanban size={14} className="text-[#3d7f68]" aria-hidden="true" />
          <p className="mt-2 text-lg font-bold leading-none text-ink">
            {faNum(projects.length)}
          </p>
          <p className="mt-1 text-[8px] text-muted">پروژه</p>
        </div>
        <div className="rounded-xl border border-line/80 bg-canvas/35 p-3.5">
          <ListChecks size={14} className="text-[#4d7c97]" aria-hidden="true" />
          <p className="mt-2 text-lg font-bold leading-none text-ink">
            {faNum(tasks.length)}
          </p>
          <p className="mt-1 text-[8px] text-muted">وظیفه</p>
        </div>
        <div className="rounded-xl border border-line/80 bg-canvas/35 p-3.5">
          <UsersRound size={14} className="text-[#816ba8]" aria-hidden="true" />
          <p className="mt-2 text-lg font-bold leading-none text-ink">
            {faNum(members.length)}
          </p>
          <p className="mt-1 text-[8px] text-muted">عضو</p>
        </div>
      </div>

      <div className="rounded-2xl border border-line/85">
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-medium text-ink">خروجی وظایف</p>
            <p className="mt-1 text-[9px] leading-5 text-muted">
              فهرست کامل وظایف را با فرمت CSV دریافت کنید.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleExport}
            leadingIcon={<Download size={14} aria-hidden="true" />}
            className="w-fit"
          >
            دریافت CSV
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-[#edd7d1] bg-[#fdf8f7] p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#934838]">
              <Trash2 size={13} aria-hidden="true" />
              بازنشانی داده‌های نمونه
            </p>
            <p className="mt-1 text-[9px] leading-5 text-[#9c6d63]">
              همه تغییرات محلی حذف و داده‌های اولیه‌ی نمایشی بازگردانده می‌شود.
            </p>
          </div>
          <Button
            variant="danger"
            size="sm"
            onClick={() => setResetOpen(true)}
            className="w-fit"
          >
            بازنشانی داده‌ها
          </Button>
        </div>
      </div>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={handleReset}
        title="بازنشانی داده‌های نمونه؟"
        description="همه تغییرات شما در پروژه‌ها، وظایف، اعضا و تنظیمات پاک می‌شود و داده‌های اولیه بازمی‌گردد. این عمل قابل بازگشت نیست."
        confirmLabel="بله، بازنشانی کن"
        cancelLabel="انصراف"
        tone="danger"
      />
    </div>
  )
}
