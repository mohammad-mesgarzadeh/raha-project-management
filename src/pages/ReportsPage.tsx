import {
  AlertTriangle,
  ArrowUpLeft,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  CircleCheckBig,
  Download,
  Gauge,
  Lightbulb,
  Timer,
  UsersRound,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AreaTrendChart } from '@/components/charts/AreaTrendChart'
import { StatCard } from '@/components/dashboard/StatCard'
import { PageHeader } from '@/components/layout/PageHeader'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Progress } from '@/components/ui/Progress'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { useToast } from '@/hooks/useToast'
import { useWorkspace } from '@/hooks/useWorkspace'
import {
  PROJECT_STATUS_META,
  PROJECT_STATUS_ORDER,
  REPORT_DATA,
  REPORT_RANGES,
  type ReportRange,
} from '@/utils/constants'
import { diffInDays, faNum } from '@/utils/date'
import { downloadTasksCsv } from '@/utils/export'

const statusColors: Record<(typeof PROJECT_STATUS_ORDER)[number], string> = {
  active: '#3d8c70',
  planning: '#d1a064',
  completed: '#8b7ab3',
  'on-hold': '#b8b5ab',
}

export function ReportsPage() {
  const { projects, tasks, members } = useWorkspace()
  const { showToast } = useToast()
  const [range, setRange] = useState<ReportRange>('7d')

  const report = REPORT_DATA[range]
  const rangeLabel = REPORT_RANGES.find((item) => item.value === range)?.label ?? ''
  const completedGrowth = Math.round(
    ((report.completedTasks - report.previousCompleted) / report.previousCompleted) * 100,
  )

  const openTasks = tasks.filter((task) => task.status !== 'done')
  const doneTasks = tasks.filter((task) => task.status === 'done')
  const overdueTasks = openTasks.filter((task) => diffInDays(task.dueDate) < 0)
  const dueThisWeek = openTasks.filter((task) => {
    const difference = diffInDays(task.dueDate)
    return difference >= 0 && difference <= 7
  })

  const projectStatusCounts = PROJECT_STATUS_ORDER.map((status) => ({
    status,
    count: projects.filter((project) => project.status === status).length,
  })).filter((item) => item.count > 0)

  const projectTotal = projects.length
  let currentAngle = 0
  const gradientSegments = projectStatusCounts.map((item) => {
    const start = currentAngle
    const angle = projectTotal > 0 ? (item.count / projectTotal) * 360 : 0
    currentAngle += angle
    return `${statusColors[item.status]} ${start}deg ${currentAngle}deg`
  })
  const donutBackground =
    gradientSegments.length > 0
      ? `conic-gradient(${gradientSegments.join(', ')})`
      : '#edf0ea'

  const workload = [...members]
    .map((member) => {
      const memberTasks = tasks.filter((task) => task.assigneeId === member.id)
      return {
        member,
        open: memberTasks.filter((task) => task.status !== 'done').length,
        total: memberTasks.length,
      }
    })
    .sort((first, second) => second.open - first.open)
  const maxOpenTasks = Math.max(...workload.map((item) => item.open), 1)
  const averageCompletion =
    tasks.length > 0 ? Math.round((doneTasks.length / tasks.length) * 100) : 0

  const handleExport = () => {
    downloadTasksCsv(tasks, projects, members)
    showToast('فایل گزارش وظایف با فرمت CSV آماده شد.')
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader
        eyebrow="تحلیل و بینش"
        title="گزارش‌ها"
        description="تصمیم‌های بهتر با نگاهی روشن به عملکرد تیم، روند تحویل کارها و ظرفیت همکاران."
        actions={
          <>
            <SegmentedControl
              options={REPORT_RANGES.map((item) => ({
                value: item.value,
                label: item.label,
              }))}
              value={range}
              onChange={setRange}
              ariaLabel="بازه زمانی گزارش"
            />
            <Button
              variant="secondary"
              onClick={handleExport}
              leadingIcon={<Download size={15} aria-hidden="true" />}
            >
              خروجی CSV
            </Button>
          </>
        }
      />

      <section
        className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="شاخص‌های گزارش"
      >
        <StatCard
          label="وظایف تحویل‌شده"
          value={faNum(report.completedTasks)}
          note="مجموع در بازه انتخابی"
          trend={{ value: `+${faNum(completedGrowth)}٪`, direction: 'up' }}
          icon={CircleCheckBig}
          tone="sage"
        />
        <StatCard
          label="نرخ تحویل به‌موقع"
          value={`${faNum(report.completionRate)}٪`}
          note="میانگین کل دوره"
          icon={Gauge}
          tone="sky"
        />
        <StatCard
          label="زمان تمرکز"
          value={`${faNum(report.focusHours)} ساعت`}
          note="تجمیع جلسات کاری تیم"
          icon={Timer}
          tone="amber"
        />
        <StatCard
          label="اعضای فعال"
          value={faNum(report.activeMembers)}
          note={`از ${faNum(members.length)} عضو فضای کاری`}
          icon={UsersRound}
          tone="violet"
        />
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <section className="surface-card p-5 sm:p-6 xl:col-span-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-[15px] font-semibold text-ink">روند تحویل کارها</h2>
              <p className="mt-1 text-[10px] text-muted">
                مقایسه وظایف تکمیل‌شده با جلسات و بازبینی‌ها در {rangeLabel} گذشته
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#e9f3ed] px-2 py-1 text-[9px] font-semibold text-[#2d6e57]">
              <ArrowUpLeft size={11} aria-hidden="true" />
              {faNum(completedGrowth)}٪ بیشتر از دوره قبل
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[9px] text-muted">
              <span className="size-2 rounded-full bg-[#1b755d]" aria-hidden="true" />
              وظایف تحویل‌شده
            </span>
            <span className="flex items-center gap-1.5 text-[9px] text-muted">
              <span className="size-2 rounded-full bg-[#c7cdc5]" aria-hidden="true" />
              جلسات و بازبینی‌ها
            </span>
          </div>

          <div key={range} className="mt-3">
            <AreaTrendChart data={report.points} height={250} />
          </div>

          <div className="mt-4 grid grid-cols-3 divide-x divide-x-reverse divide-line/70 border-t border-line/70 pt-4">
            <div className="px-3 text-center first:ps-0 last:pe-0">
              <p className="text-lg font-bold text-ink">{faNum(report.completedTasks)}</p>
              <p className="mt-1 text-[8px] text-muted">وظیفه تحویل‌شده</p>
            </div>
            <div className="px-3 text-center">
              <p className="text-lg font-bold text-ink">
                {faNum(report.activeMembers)}
              </p>
              <p className="mt-1 text-[8px] text-muted">عضو فعال</p>
            </div>
            <div className="px-3 text-center">
              <p className="text-lg font-bold text-ink">{faNum(report.completionRate)}٪</p>
              <p className="mt-1 text-[8px] text-muted">نرخ تحویل</p>
            </div>
          </div>
        </section>

        <section className="surface-card flex flex-col p-5 sm:p-6 xl:col-span-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold text-ink">توزیع پروژه‌ها</h2>
              <p className="mt-1 text-[10px] text-muted">وضعیت فعلی فضای کاری</p>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <div
              className="relative flex size-36 items-center justify-center rounded-full"
              style={{ background: donutBackground }}
              role="img"
              aria-label={`${projectTotal} پروژه در ${projectStatusCounts.length} وضعیت`}
            >
              <div className="flex size-[108px] flex-col items-center justify-center rounded-full bg-surface shadow-[inset_0_0_0_1px_rgba(230,233,226,0.9)]">
                <span className="text-[26px] font-bold leading-none text-ink">
                  {faNum(projectTotal)}
                </span>
                <span className="mt-1.5 text-[8px] text-muted">پروژه</span>
              </div>
            </div>
          </div>

          <ul className="mt-6 space-y-2.5">
            {projectStatusCounts.map((item) => {
              const percentage =
                projectTotal > 0 ? Math.round((item.count / projectTotal) * 100) : 0
              return (
                <li key={item.status} className="flex items-center gap-2">
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: statusColors[item.status] }}
                    aria-hidden="true"
                  />
                  <span className="flex-1 text-[9px] text-muted">
                    {PROJECT_STATUS_META[item.status].label}
                  </span>
                  <span className="text-[9px] font-medium tabular-nums text-ink-soft">
                    {faNum(item.count)}
                  </span>
                  <span className="w-8 text-end text-[8px] tabular-nums text-muted-soft">
                    {faNum(percentage)}٪
                  </span>
                </li>
              )
            })}
          </ul>

          <Link
            to="/projects"
            className="mt-auto inline-flex items-center justify-center gap-1 border-t border-line/70 pt-4 text-[10px] font-medium text-brand transition-colors hover:text-brand-dark"
          >
            مشاهده همه پروژه‌ها
            <ChevronLeft size={12} aria-hidden="true" />
          </Link>
        </section>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <section className="surface-card p-5 sm:p-6 xl:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold text-ink">ظرفیت کاری تیم</h2>
              <p className="mt-1 text-[10px] text-muted">وظایف باز فعلی هر عضو</p>
            </div>
            <Link
              to="/team"
              className="inline-flex items-center gap-1 text-[10px] font-medium text-brand transition-colors hover:text-brand-dark"
            >
              مشاهده تیم
              <ChevronLeft size={12} aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-4 space-y-4">
            {workload.map(({ member, open, total }) => (
              <li key={member.id} className="flex items-center gap-3">
                <Avatar name={member.name} accent={member.accent} size="sm" decorative />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-medium text-ink">
                        {member.name}
                      </p>
                      <p className="mt-0.5 truncate text-[8px] text-muted">{member.role}</p>
                    </div>
                    <span className="shrink-0 text-[9px] text-muted">
                      <span className="font-semibold text-ink">{faNum(open)}</span> باز
                    </span>
                  </div>
                  <Progress
                    value={(open / maxOpenTasks) * 100}
                    className="mt-2 h-1.5"
                    label={`بار کاری ${member.name}`}
                  />
                </div>
                <span className="w-10 shrink-0 text-end text-[8px] text-muted-soft">
                  {faNum(total)} کل
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="surface-card p-5 sm:p-6 xl:col-span-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold text-ink">سلامت جریان کار</h2>
              <p className="mt-1 text-[10px] text-muted">نمایی از وضعیت فعلی وظایف</p>
            </div>
            <span className="flex size-8 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Gauge size={15} aria-hidden="true" />
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-line/75 bg-canvas/45 p-3">
              <span className="flex items-center gap-1 text-[8px] text-muted">
                <CheckCircle2 size={11} className="text-[#3d8c70]" aria-hidden="true" />
                تکمیل‌شده
              </span>
              <p className="mt-1.5 text-base font-bold text-ink">{faNum(doneTasks.length)}</p>
            </div>
            <div className="rounded-xl border border-line/75 bg-canvas/45 p-3">
              <span className="flex items-center gap-1 text-[8px] text-muted">
                <CalendarClock size={11} className="text-[#c18b43]" aria-hidden="true" />
                این هفته
              </span>
              <p className="mt-1.5 text-base font-bold text-ink">{faNum(dueThisWeek.length)}</p>
            </div>
            <div className="rounded-xl border border-line/75 bg-canvas/45 p-3">
              <span className="flex items-center gap-1 text-[8px] text-muted">
                <AlertTriangle
                  size={11}
                  className={overdueTasks.length > 0 ? 'text-danger' : 'text-[#3d8c70]'}
                  aria-hidden="true"
                />
                عقب‌افتاده
              </span>
              <p className="mt-1.5 text-base font-bold text-ink">{faNum(overdueTasks.length)}</p>
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[9px] text-muted">نرخ تکمیل کل وظایف</span>
              <span className="text-[9px] font-semibold text-ink">{faNum(averageCompletion)}٪</span>
            </div>
            <Progress value={averageCompletion} className="h-2" />
            <div className="mt-3 flex items-center justify-between text-[8px] text-muted-soft">
              <span>{faNum(doneTasks.length)} انجام‌شده</span>
              <span>{faNum(openTasks.length)} در جریان</span>
            </div>
          </div>

          <div className="mt-5 flex gap-2.5 rounded-xl border border-[#eadfc9] bg-[#fcf8ef] p-3">
            <Lightbulb size={15} className="mt-0.5 shrink-0 text-[#a67834]" aria-hidden="true" />
            <p className="text-[9px] leading-5 text-[#7d633b]">
              {overdueTasks.length > 0
                ? `${faNum(overdueTasks.length)} وظیفه از موعد گذشته است؛ اولویت‌بندی مجدد را در نظر بگیرید.`
                : `هیچ وظیفه‌ای عقب نیفتاده است. ${faNum(dueThisWeek.length)} وظیفه تا پایان هفته پیش رو داریم.`}
            </p>
          </div>

          <Link
            to="/tasks"
            className="mt-4 inline-flex items-center gap-1 text-[10px] font-medium text-brand transition-colors hover:text-brand-dark"
          >
            مشاهده جزئیات وظایف
            <ChevronLeft size={12} aria-hidden="true" />
          </Link>
        </section>
      </div>

      <p className="border-t border-line/70 pt-4 text-[9px] leading-6 text-muted-soft">
        داده‌های این گزارش نمونه و برای نمایش تجربه محصول است. خروجی CSV شامل وظایف فعلی
        فضای کاری است.
      </p>
    </div>
  )
}
