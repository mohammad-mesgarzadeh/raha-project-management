import { BellRing, Database, Settings2, UserRound } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '@/components/layout/PageHeader'
import { DataSettings } from '@/components/settings/DataSettings'
import { NotificationSettings } from '@/components/settings/NotificationSettings'
import { ProfileSettingsForm } from '@/components/settings/ProfileSettingsForm'
import { Avatar } from '@/components/ui/Avatar'
import { useWorkspace } from '@/hooks/useWorkspace'
import { cn } from '@/utils/cn'

const settingsTabs = [
  {
    value: 'profile',
    label: 'پروفایل',
    icon: UserRound,
    title: 'اطلاعات حساب',
    description: 'نام، نقش، راه‌های ارتباطی و ترجیحات نمایش خود را مدیریت کنید.',
  },
  {
    value: 'notifications',
    label: 'اعلان‌ها',
    icon: BellRing,
    title: 'ترجیحات اعلان',
    description: 'انتخاب کنید چه اطلاعاتی برای شما مهم‌تر است.',
  },
  {
    value: 'data',
    label: 'داده‌ها',
    icon: Database,
    title: 'داده‌ها و پشتیبان',
    description: 'خروجی بگیرید یا فضای کاری را به وضعیت اولیه برگردانید.',
  },
] as const

type SettingsTab = (typeof settingsTabs)[number]['value']

export function SettingsPage() {
  const { profile } = useWorkspace()
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedTab = searchParams.get('tab')
  const activeTab: SettingsTab =
    settingsTabs.find((tab) => tab.value === requestedTab)?.value ?? 'profile'
  const activeTabMeta = settingsTabs.find((tab) => tab.value === activeTab) ?? settingsTabs[0]

  const selectTab = (tab: SettingsTab) => {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('tab', tab)
    setSearchParams(nextParams)
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader
        eyebrow="تنظیمات فضای کاری"
        title="تنظیمات"
        description="فضای کاری را مطابق شیوه‌ی کار خود تنظیم کنید. همه تغییرات در همین مرورگر باقی می‌مانند."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="surface-card h-fit p-2.5 lg:sticky lg:top-28 lg:p-3">
          <div className="hidden items-center gap-3 rounded-xl bg-canvas/55 p-3 lg:flex">
            <Avatar
              name={profile.name}
              accent={profile.avatarAccent}
              size="sm"
              presence="online"
            />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-ink">{profile.name}</p>
              <p className="mt-0.5 truncate text-[9px] text-muted">{profile.email}</p>
            </div>
          </div>

          <nav
            className="scrollbar-none flex items-center gap-1 overflow-x-auto lg:mt-3 lg:flex-col lg:items-stretch lg:overflow-visible"
            aria-label="بخش‌های تنظیمات"
          >
            {settingsTabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.value
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => selectTab(tab.value)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex h-10 shrink-0 items-center gap-2.5 rounded-xl px-3 text-[10px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25 lg:w-full',
                    isActive
                      ? 'bg-brand-soft text-brand'
                      : 'text-muted hover:bg-canvas hover:text-ink',
                  )}
                >
                  <Icon size={15} aria-hidden="true" />
                  {tab.label}
                  {isActive && (
                    <span className="ms-auto hidden size-1.5 rounded-full bg-brand lg:block" />
                  )}
                </button>
              )
            })}
          </nav>

          <div className="mt-3 hidden items-start gap-2 border-t border-line/75 px-2 pt-3 lg:flex">
            <Settings2 size={12} className="mt-0.5 shrink-0 text-muted-soft" aria-hidden="true" />
            <p className="text-[8px] leading-5 text-muted-soft">
              تنظیمات در حافظه‌ی محلی مرورگر شما ذخیره می‌شود و بین دستگاه‌ها
              همگام‌سازی نمی‌شود.
            </p>
          </div>
        </aside>

        <section className="surface-card p-5 sm:p-6">
          <header className="mb-6 border-b border-line/75 pb-5">
            <h2 className="text-[16px] font-semibold text-ink">{activeTabMeta.title}</h2>
            <p className="mt-1.5 max-w-xl text-[10px] leading-6 text-muted">
              {activeTabMeta.description}
            </p>
          </header>

          {activeTab === 'profile' && <ProfileSettingsForm />}
          {activeTab === 'notifications' && <NotificationSettings />}
          {activeTab === 'data' && <DataSettings />}
        </section>
      </div>
    </div>
  )
}
