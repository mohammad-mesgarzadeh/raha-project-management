import {
  Bell,
  CalendarClock,
  CheckCheck,
  CircleCheckBig,
  FolderKanban,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDismiss } from '@/hooks/useDismiss'
import type { NotificationItem } from '@/types'
import { cn } from '@/utils/cn'

const initialNotifications: NotificationItem[] = [
  {
    id: 'notification-review',
    title: 'بازبینی طراحی در انتظار شماست',
    description: 'سارا احمدی وظیفه «بازبینی جریان خرید» را برای بازخورد شما به‌روزرسانی کرد.',
    time: '۱۲ دقیقه پیش',
    read: false,
    href: '/tasks?q=بازبینی',
    tone: 'task',
  },
  {
    id: 'notification-campaign',
    title: 'کمپین زمستانه به‌روزرسانی شد',
    description: 'مهسا کریمی سناریوی اصلی کمپین را به پروژه اضافه کرد.',
    time: '۲ ساعت پیش',
    read: false,
    href: '/projects/project-winter-campaign',
    tone: 'project',
  },
  {
    id: 'notification-meeting',
    title: 'جلسه بازبینی هفتگی',
    description: 'فردا ساعت ۱۰:۰۰ با تیم محصول؛ مرور اهداف هفته و مسیر اجرا.',
    time: 'دیروز',
    read: false,
    href: '/tasks',
    tone: 'meeting',
  },
]

const iconMap = {
  project: FolderKanban,
  task: CircleCheckBig,
  meeting: CalendarClock,
} as const

const iconToneMap = {
  project: 'bg-[#fbf1df] text-[#916327]',
  task: 'bg-[#e8f1f7] text-[#316a89]',
  meeting: 'bg-[#ecebf7] text-[#65538e]',
} as const

export function NotificationMenu() {
  const [open, setOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const unreadCount = notifications.filter((item) => !item.read).length
  const menuRef = useDismiss<HTMLDivElement>(open, () => setOpen(false))

  const markAllAsRead = () => {
    setNotifications((current) => current.map((item) => ({ ...item, read: true })))
  }

  const markAsRead = (id: string) => {
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, read: true } : item)),
    )
    setOpen(false)
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={unreadCount > 0 ? `${unreadCount} اعلان خوانده‌نشده` : 'اعلان‌ها'}
        aria-expanded={open}
        aria-haspopup="true"
        className="relative inline-flex size-10 items-center justify-center rounded-xl border border-line/80 bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25"
      >
        <Bell size={17} strokeWidth={1.9} aria-hidden="true" />
        {unreadCount > 0 && (
          <span className="absolute -end-0.5 -top-0.5 flex size-[17px] items-center justify-center rounded-full border-2 border-surface bg-[#c26a56] text-[8px] font-bold leading-none text-white">
            {unreadCount.toLocaleString('fa-IR')}
          </span>
        )}
      </button>

      {open && (
        <div className="popover-enter absolute end-0 top-full z-50 mt-2 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-surface shadow-float">
          <div className="flex items-center justify-between border-b border-line/80 px-4 py-3.5">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-ink">اعلان‌ها</h3>
              {unreadCount > 0 && (
                <span className="rounded-full bg-brand-soft px-1.5 py-0.5 text-[9px] font-semibold text-brand">
                  {unreadCount.toLocaleString('fa-IR')} تازه
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="inline-flex items-center gap-1 text-[10px] font-medium text-brand transition-colors hover:text-brand-dark disabled:cursor-default disabled:opacity-40"
            >
              <CheckCheck size={13} aria-hidden="true" />
              خواندن همه
            </button>
          </div>

          <div className="max-h-[22rem] overflow-y-auto">
            {notifications.map((notification) => {
              const Icon = iconMap[notification.tone]
              return (
                <Link
                  key={notification.id}
                  to={notification.href}
                  onClick={() => markAsRead(notification.id)}
                  className={cn(
                    'flex gap-3 border-b border-line/60 px-4 py-3.5 transition-colors last:border-b-0 hover:bg-canvas/80',
                    !notification.read && 'bg-[#fbfdfb]',
                  )}
                >
                  <span
                    className={cn(
                      'mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[10px]',
                      iconToneMap[notification.tone],
                    )}
                  >
                    <Icon size={15} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start gap-2">
                      <span
                        className={cn(
                          'flex-1 text-[11px] leading-5',
                          notification.read ? 'font-medium text-ink-soft' : 'font-semibold text-ink',
                        )}
                      >
                        {notification.title}
                      </span>
                      {!notification.read && (
                        <span
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand"
                          aria-label="خوانده‌نشده"
                        />
                      )}
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-[10px] leading-5 text-muted">
                      {notification.description}
                    </span>
                    <span className="mt-1.5 block text-[9px] text-muted-soft">
                      {notification.time}
                    </span>
                  </span>
                </Link>
              )
            })}
          </div>

          <div className="border-t border-line/70 bg-canvas/35 px-4 py-2.5 text-center">
            <Link
              to="/tasks"
              onClick={() => setOpen(false)}
              className="text-[10px] font-medium text-muted transition-colors hover:text-brand"
            >
              مشاهده همه فعالیت‌ها
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
