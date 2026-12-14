import {
  ChartNoAxesCombined,
  ChevronLeft,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  Settings2,
  UsersRound,
  X,
} from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'
import { Avatar } from '@/components/ui/Avatar'
import { useWorkspace } from '@/hooks/useWorkspace'
import { cn } from '@/utils/cn'
import { faNum } from '@/utils/date'
import { BrandLogo } from './BrandLogo'

const navigation = [
  { to: '/', label: 'داشبورد', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'پروژه‌ها', icon: FolderKanban },
  { to: '/tasks', label: 'وظایف', icon: ListChecks },
  { to: '/team', label: 'تیم', icon: UsersRound },
  { to: '/reports', label: 'گزارش‌ها', icon: ChartNoAxesCombined },
  { to: '/settings', label: 'تنظیمات', icon: Settings2 },
] as const

interface SidebarContentProps {
  onNavigate?: () => void
  onClose?: () => void
  showClose?: boolean
}

export function SidebarContent({ onNavigate, onClose, showClose = false }: SidebarContentProps) {
  const { projects, tasks, members, profile } = useWorkspace()
  const activeProjects = projects.filter(
    (project) => project.status === 'active' || project.status === 'planning',
  ).length
  const openTasks = tasks.filter((task) => task.status !== 'done').length

  return (
    <div className="relative z-10 flex h-full flex-col">
      <div className="flex items-center justify-between px-2 pt-1">
        <BrandLogo onDark linked />
        {showClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن منوی اصلی"
            className="inline-flex size-9 items-center justify-center rounded-xl text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mx-2 mt-6 flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.045] px-3 py-2.5">
        <span className="relative flex size-7 items-center justify-center rounded-lg bg-[#2d5346] text-[10px] font-bold text-[#dcefe6]">
          اس
          <span className="absolute -bottom-0.5 -left-0.5 size-2 rounded-full border-2 border-[#183c31] bg-emerald-400" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[11px] font-medium text-white/85">
            استودیو رها
          </span>
          <span className="mt-0.5 block text-[9px] text-white/35">فضای کاری تیم محصول</span>
        </span>
        <span className="rounded-md bg-white/[0.07] px-1.5 py-0.5 text-[8px] font-semibold tracking-wide text-white/45">
          PRO
        </span>
      </div>

      <nav className="mt-6 flex-1" aria-label="ناوبری اصلی">
        <p className="mb-2 px-3 text-[9px] font-semibold tracking-[0.12em] text-white/30">
          فضای کاری
        </p>
        <ul className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={'end' in item ? item.end : false}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      'sidebar-nav-link group',
                      isActive
                        ? 'bg-[#edf4ef] text-[#16352b] shadow-[0_8px_24px_-16px_rgba(0,0,0,0.7)]'
                        : 'text-[#9cb1a9] hover:bg-white/[0.055] hover:text-white',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={18}
                        strokeWidth={isActive ? 2.2 : 1.8}
                        className={cn(
                          'shrink-0 transition-colors',
                          isActive ? 'text-brand' : 'text-[#8fa69d] group-hover:text-white/85',
                        )}
                        aria-hidden="true"
                      />
                      <span className="flex-1">{item.label}</span>
                      {item.to === '/tasks' && openTasks > 0 && (
                        <span
                          className={cn(
                            'min-w-5 rounded-md px-1.5 py-0.5 text-center text-[9px] font-semibold',
                            isActive
                              ? 'bg-brand/10 text-brand'
                              : 'bg-white/[0.07] text-white/45',
                          )}
                        >
                          {faNum(openTasks)}
                        </span>
                      )}
                      {item.to === '/projects' && activeProjects > 0 && (
                        <span
                          className={cn(
                            'min-w-5 rounded-md px-1.5 py-0.5 text-center text-[9px] font-semibold',
                            isActive
                              ? 'bg-brand/10 text-brand'
                              : 'bg-white/[0.07] text-white/45',
                          )}
                        >
                          {faNum(activeProjects)}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mx-1 mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.045] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-medium text-white/60">ظرفیت فضای کاری</span>
          <span className="text-[9px] font-semibold tabular-nums text-white/38">
            {faNum(activeProjects)} از {faNum(10)}
          </span>
        </div>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.09]">
          <div
            className="h-full rounded-full bg-gradient-to-l from-[#74b299] to-[#c7e3d5]"
            style={{ width: `${Math.min(100, (activeProjects / 10) * 100)}%` }}
          />
        </div>
        <p className="mt-2.5 text-[9px] leading-5 text-white/30">
          {faNum(members.length)} هم‌تیمی در این فضا فعال هستند.
        </p>
      </div>

      <Link
        to="/settings"
        onClick={onNavigate}
        className="group mx-1 mt-3 flex items-center gap-2.5 rounded-xl border border-transparent p-2 transition-colors hover:border-white/[0.07] hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25"
        aria-label="حساب کاربری و تنظیمات"
      >
        <Avatar name={profile.name} accent={profile.avatarAccent} size="sm" presence="online" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[11px] font-medium text-white/90">
            {profile.name}
          </span>
          <span className="mt-0.5 block truncate text-[9px] text-white/38">{profile.role}</span>
        </span>
        <ChevronLeft
          size={14}
          className="text-white/25 transition-transform group-hover:-translate-x-0.5 group-hover:text-white/50"
          aria-hidden="true"
        />
      </Link>
    </div>
  )
}
