import { ChevronDown, Settings2, UsersRound } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar } from '@/components/ui/Avatar'
import { useDismiss } from '@/hooks/useDismiss'
import { useWorkspace } from '@/hooks/useWorkspace'

export function ProfileMenu() {
  const { profile } = useWorkspace()
  const [open, setOpen] = useState(false)
  const menuRef = useDismiss<HTMLDivElement>(open, () => setOpen(false))

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="حساب کاربری"
        onClick={() => setOpen((current) => !current)}
        className="flex items-center gap-2 rounded-xl p-0.5 pe-1 transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25"
      >
        <Avatar name={profile.name} accent={profile.avatarAccent} size="sm" />
        <span className="hidden max-w-28 text-right xl:block">
          <span className="block truncate text-[11px] font-semibold text-ink">
            {profile.name}
          </span>
          <span className="mt-0.5 block truncate text-[9px] text-muted">{profile.role}</span>
        </span>
        <ChevronDown
          size={13}
          className="hidden text-muted-soft transition-transform xl:block"
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="popover-enter absolute end-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-line bg-surface shadow-float">
          <div className="border-b border-line/70 bg-canvas/45 px-4 py-4">
            <div className="flex items-center gap-3">
              <Avatar name={profile.name} accent={profile.avatarAccent} size="md" />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-ink">{profile.name}</p>
                <p className="mt-0.5 truncate text-[10px] text-muted">{profile.email}</p>
              </div>
            </div>
          </div>
          <div className="p-1.5">
            <Link
              to="/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[11px] font-medium text-ink-soft transition-colors hover:bg-canvas hover:text-ink"
            >
              <Settings2 size={15} className="text-muted" aria-hidden="true" />
              پروفایل و تنظیمات
            </Link>
            <Link
              to="/team"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[11px] font-medium text-ink-soft transition-colors hover:bg-canvas hover:text-ink"
            >
              <UsersRound size={15} className="text-muted" aria-hidden="true" />
              مشاهده تیم
            </Link>
          </div>
          <div className="border-t border-line/70 px-4 py-2.5">
            <p className="text-[9px] leading-5 text-muted-soft">
              داده‌ها به‌صورت محلی در این مرورگر نگهداری می‌شوند.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
