import {
  ArrowUpLeft,
  CalendarDays,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronLeft,
  CircleCheckBig,
  FolderKanban,
  Plus,
  TrendingUp,
  UsersRound,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AreaTrendChart } from '@/components/charts/AreaTrendChart'
import { FocusPanel } from '@/components/dashboard/FocusPanel'
import { StatCard } from '@/components/dashboard/StatCard'
import { PageHeader } from '@/components/layout/PageHeader'
import { TaskFormModal } from '@/components/tasks/TaskFormModal'
import { TaskInlineRow } from '@/components/tasks/TaskCard'
import { AvatarGroup } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { LinkButton } from '@/components/ui/LinkButton'
import { Progress } from '@/components/ui/Progress'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { useTaskToggle } from '@/hooks/useTaskToggle'
import { useWorkspace } from '@/hooks/useWorkspace'
import type { ChartRange } from '@/utils/constants'
import {
  ACCENT_STYLES,
  PRODUCTIVITY_DATA,
  PROJECT_STATUS_META,
  REPORT_DATA,
} from '@/utils/constants'
import { faNum, formatDueDate, formatDate, getGreeting, todayISO, todayLabel } from '@/utils/date'

const chartOptions = [
  { value: 'week' as const, label: 'این هفته' },
  { value: 'last-week' as const, label: 'هفته قبل' },
]

export function DashboardPage() {
  const { projects, tasks, members, profile } = useWorkspace()
  const toggleTask = useTaskToggle()
  const [chartRange, setChartRange] = useState<ChartRange>('week')
  const [taskModalOpen, setTaskModalOpen] = useState(false)

  const openTasks = tasks.filter((task) => task.status !== 'done')
  const activeProjects = projects.filter(
    (project) => project.status === 'active' || project.status === 'planning',
  )
  const onlineMembers = members.filter((member) => member.presence === 'online').length
  const dueTodayCount = openTasks.filter((task) => task.dueDate <= todayISO()).length
  const urgentCount = openTasks.filter((task) => task.priority === 'urgent').length
  const averageProgress =
    projects.length > 0
      ? Math.round(
          projects.reduce((total, project) => total + project.progress, 0) / projects.length,
        )
      : 0

  const priorityRank = { urgent: 4, high: 3, medium: 2, low: 1 } as const
  const sortedOpenTasks = [...openTasks].sort((first, second) => {
    const dueComparison = first.dueDate.localeCompare(second.dueDate)
    if (dueComparison !== 0) return dueComparison
    return priorityRank[second.priority] - priorityRank[first.priority]
  })
  const focusTasks = sortedOpenTasks.slice(0, 3)
  const focusTaskIds = new Set(focusTasks.map((task) => task.id))
  const upcomingTasks = sortedOpenTasks
    .filter((task) => !focusTaskIds.has(task.id))
    .slice(0, 4)

  const currentChartData = PRODUCTIVITY_DATA[chartRange]
  const currentTotal = currentChartData.reduce((total, point) => total + point.value, 0)
  const previousTotal = PRODUCTIVITY_DATA['last-week'].reduce(
    (total, point) => total + point.value,
    0,
  )
  const growth = Math.round(((currentTotal - previousTotal) / previousTotal) * 100)

  const highlightedProjects = [...activeProjects]
    .sort((first, second) => first.dueDate.localeCompare(second.dueDate))
    .slice(0, 3)

  const firstName = profile.name.split(' ')[0] ?? profile.name

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader
        documentTitle="داشبورد"
        eyebrow={todayLabel()}
        title={`${getGreeting()}، ${firstName}`}
        description="اینجا تصویری زنده از پروژه‌ها، وظایف و انرژی تیم شماست."
        actions={
          <>
            <LinkButton
              to="/reports"
              variant="secondary"
              leadingIcon={<ChartNoAxesCombined size={16} aria-hidden="true" />}
            >
              گزارش هفته
            </LinkButton>
            <Button
              onClick={() => setTaskModalOpen(true)}
              leadingIcon={<Plus size={16} aria-hidden="true" />}
            >
              وظیفه جدید
            </Button>
          </>
        }
      />

      <section
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="آمار کلیدی"
      >
        <StatCard
          label="پروژه‌های فعال"
          value={faNum(activeProjects.length)}
          note={`${faNum(projects.length)} پروژه در فضای کاری`}
          icon={FolderKanban}
          tone="sage"
        />
        <StatCard
          label="وظایف امروز"
          value={faNum(dueTodayCount)}
          note={
            urgentCount > 0
              ? `${faNum(urgentCount)} وظیفه با اولویت فوری`
              : 'هیچ وظیفه فوری دیگری نیست'
          }
          icon={CircleCheckBig}
          tone="amber"
        />
        <StatCard
          label="میانگین پیشرفت"
          value={`${faNum(averageProgress)}٪`}
          note="در تمام پروژه‌های فضای کاری"
          icon={TrendingUp}
          tone="sky"
        />
        <StatCard
          label="اعضای تیم"
          value={faNum(members.length)}
          note={`${faNum(onlineMembers)} نفر همین حالا آنلاین`}
          icon={UsersRound}
          tone="violet"
        />
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <section className="surface-card p-5 sm:p-6 xl:col-span-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-[15px] font-semibold text-ink">بهره‌وری تیم</h2>
              <p className="mt-1 text-[10px] text-muted">
                روند وظایف تکمیل‌شده و جلسات هماهنگی در طول هفته
              </p>
            </div>
            <SegmentedControl
              options={chartOptions}
              value={chartRange}
              onChange={setChartRange}
              ariaLabel="بازه زمانی نمودار"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-[9px] text-muted">
                <span className="size-2 rounded-full bg-[#1b755d]" aria-hidden="true" />
                وظایف تکمیل‌شده
              </span>
              <span className="flex items-center gap-1.5 text-[9px] text-muted">
                <span className="size-2 rounded-full bg-[#c7cdc5]" aria-hidden="true" />
                جلسات و بازبینی
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-md bg-[#e9f3ed] px-1.5 py-1 text-[9px] font-semibold text-[#2d6e57]">
              <ArrowUpLeft size={11} aria-hidden="true" />
              {faNum(Math.max(growth, 0))}٪ رشد هفتگی
            </span>
          </div>

          <div className="mt-3">
            <AreaTrendChart data={currentChartData} height={238} />
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-line/70 pt-3 text-[9px] text-muted-soft">
            <span>مجموع {faNum(currentTotal)} وظیفه در این دوره</span>
            <Link
              to="/reports"
              className="inline-flex items-center gap-1 font-medium text-brand transition-colors hover:text-brand-dark"
            >
              تحلیل کامل
              <ChevronLeft size={12} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <div className="xl:col-span-4">
          <FocusPanel
            score={REPORT_DATA['7d'].completionRate}
            tasks={focusTasks}
            projects={projects}
            onToggleTask={toggleTask}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <section className="surface-card p-5 sm:p-6 xl:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold text-ink">پروژه‌های در جریان</h2>
              <p className="mt-1 text-[10px] text-muted">نزدیک‌ترین تحویل‌ها در فضای کاری</p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-[10px] font-medium text-brand transition-colors hover:text-brand-dark"
            >
              همه پروژه‌ها
              <ChevronLeft size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-3 divide-y divide-line/70">
            {highlightedProjects.map((project) => {
              const accent = ACCENT_STYLES[project.accent]
              const projectMembers = project.memberIds
                .map((memberId) => members.find((member) => member.id === memberId))
                .filter((member): member is NonNullable<typeof member> => Boolean(member))
                .map((member) => ({
                  id: member.id,
                  name: member.name,
                  accent: member.accent,
                }))
              const status = PROJECT_STATUS_META[project.status]

              return (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="group flex items-center gap-3 py-3.5 first:pt-2 last:pb-1"
                >
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${accent.soft} ${accent.text} ${accent.border}`}
                  >
                    <FolderKanban size={17} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-[11px] font-medium text-ink transition-colors group-hover:text-brand">
                        {project.title}
                      </h3>
                      <Badge tone={status.tone} className="hidden sm:inline-flex">
                        {status.label}
                      </Badge>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-[9px] text-muted-soft">
                      <CalendarDays size={11} aria-hidden="true" />
                      تحویل {formatDate(project.dueDate)}
                      <span className="hidden text-muted sm:inline">·</span>
                      <span className="hidden sm:inline">
                        {faNum(project.memberIds.length)} عضو
                      </span>
                    </p>
                  </div>
                  <div className="hidden w-24 shrink-0 md:block">
                    <Progress
                      value={project.progress}
                      className="h-1.5"
                      label={`پیشرفت ${project.title}`}
                    />
                  </div>
                  <span className="w-8 shrink-0 text-end text-[10px] font-semibold tabular-nums text-muted">
                    {faNum(project.progress)}٪
                  </span>
                  <div className="hidden lg:block xl:hidden 2xl:block">
                    <AvatarGroup people={projectMembers} max={3} size="xs" />
                  </div>
                  <ChevronLeft
                    size={14}
                    className="shrink-0 text-muted-soft transition-transform group-hover:-translate-x-1 group-hover:text-brand"
                    aria-hidden="true"
                  />
                </Link>
              )
            })}
          </div>
        </section>

        <section className="surface-card flex flex-col p-5 sm:p-6 xl:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold text-ink">کارهای پیشِ رو</h2>
              <p className="mt-1 text-[10px] text-muted">
                {faNum(openTasks.length)} وظیفه باز در فضای کاری
              </p>
            </div>
            <Link
              to="/tasks"
              className="inline-flex items-center gap-1 text-[10px] font-medium text-brand transition-colors hover:text-brand-dark"
            >
              برد وظایف
              <ChevronLeft size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-3 flex-1 divide-y divide-line/65">
            {upcomingTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 size={22} className="text-brand/70" aria-hidden="true" />
                <p className="mt-3 text-[11px] font-medium text-ink">همه کارها انجام شده‌اند</p>
                <p className="mt-1 text-[9px] text-muted">برای امروز وظیفه‌ای باقی نمانده است.</p>
              </div>
            ) : (
              upcomingTasks.map((task) => (
                <TaskInlineRow
                  key={task.id}
                  task={task}
                  project={projects.find((project) => project.id === task.projectId)}
                  assignee={members.find((member) => member.id === task.assigneeId)}
                  onToggle={toggleTask}
                />
              ))
            )}
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl border border-line/80 bg-canvas/55 px-3 py-2.5">
            <span className="flex items-center gap-1.5 text-[9px] text-muted">
              <CircleCheckBig size={13} className="text-brand" aria-hidden="true" />
              {faNum(tasks.filter((task) => task.status === 'done').length)} وظیفه تا امروز تکمیل
              شده است
            </span>
            <span className="text-[9px] text-muted-soft">
              {formatDueDate(todayISO()).label}
            </span>
          </div>
        </section>
      </div>

      {taskModalOpen && <TaskFormModal onClose={() => setTaskModalOpen(false)} />}
    </div>
  )
}
