import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  Circle,
  FolderX,
  Pencil,
  Plus,
  UsersRound,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '@/components/layout/PageHeader'
import { ProjectFormModal } from '@/components/projects/ProjectFormModal'
import { TaskFormModal } from '@/components/tasks/TaskFormModal'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { LinkButton } from '@/components/ui/LinkButton'
import { Progress } from '@/components/ui/Progress'
import { useTaskToggle } from '@/hooks/useTaskToggle'
import { useWorkspace } from '@/hooks/useWorkspace'
import type { TaskStatus } from '@/types'
import { cn } from '@/utils/cn'
import {
  ACCENT_STYLES,
  PRIORITY_META,
  PROJECT_STATUS_META,
  TASK_STATUS_META,
  TASK_STATUS_ORDER,
} from '@/utils/constants'
import {
  diffInDays,
  faNum,
  formatDate,
  formatDueDate,
} from '@/utils/date'

type TaskFilter = TaskStatus | 'all'

export function ProjectDetailsPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const { projects, tasks, members, profile } = useWorkspace()
  const toggleTask = useTaskToggle()
  const [taskFilter, setTaskFilter] = useState<TaskFilter>('all')
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [taskModalOpen, setTaskModalOpen] = useState(false)

  const project = projects.find((item) => item.id === projectId)

  if (!project) {
    return (
      <div className="space-y-6">
        <PageHeader
          documentTitle="پروژه پیدا نشد"
          eyebrow="جزئیات پروژه"
          title="پروژه پیدا نشد"
          description="این پروژه وجود ندارد یا از فضای کاری حذف شده است."
        />
        <div className="surface-card">
          <EmptyState
            icon={FolderX}
            title="مسیر پروژه معتبر نیست"
            description="به فهرست پروژه‌ها برگردید و پروژه مورد نظر را دوباره انتخاب کنید."
            action={
              <LinkButton to="/projects" leadingIcon={<ArrowRight size={15} />}>
                بازگشت به پروژه‌ها
              </LinkButton>
            }
          />
        </div>
      </div>
    )
  }

  const accent = ACCENT_STYLES[project.accent]
  const projectStatus = PROJECT_STATUS_META[project.status]
  const projectMembers = project.memberIds
    .map((memberId) => members.find((member) => member.id === memberId))
    .filter((member): member is NonNullable<typeof member> => Boolean(member))

  const projectTasks = tasks
    .filter((task) => task.projectId === project.id)
    .sort((first, second) => {
      const statusComparison =
        TASK_STATUS_ORDER.indexOf(first.status) - TASK_STATUS_ORDER.indexOf(second.status)
      if (statusComparison !== 0) return statusComparison
      return first.dueDate.localeCompare(second.dueDate)
    })

  const completedTasks = projectTasks.filter((task) => task.status === 'done').length
  const openTasks = projectTasks.length - completedTasks
  const filteredTasks =
    taskFilter === 'all'
      ? projectTasks
      : projectTasks.filter((task) => task.status === taskFilter)
  const daysRemaining = diffInDays(project.dueDate)
  const due = formatDueDate(project.dueDate)

  return (
    <div className="space-y-5 sm:space-y-6">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-[10px] font-medium text-muted transition-colors hover:text-brand"
      >
        <ArrowRight size={13} aria-hidden="true" />
        بازگشت به پروژه‌ها
      </Link>

      <PageHeader
        eyebrow="جزئیات پروژه"
        title={project.title}
        description={project.description}
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() => setEditModalOpen(true)}
              leadingIcon={<Pencil size={15} aria-hidden="true" />}
            >
              ویرایش
            </Button>
            <Button
              onClick={() => setTaskModalOpen(true)}
              leadingIcon={<Plus size={16} aria-hidden="true" />}
            >
              وظیفه جدید
            </Button>
          </>
        }
      />

      <section className="surface-card relative overflow-hidden">
        <div className={cn('h-1.5 w-full', accent.swatch)} aria-hidden="true" />
        <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'flex size-10 items-center justify-center rounded-xl border',
                  accent.soft,
                  accent.text,
                  accent.border,
                )}
                aria-hidden="true"
              >
                <CheckCircle2 size={18} strokeWidth={1.8} />
              </span>
              <Badge tone={projectStatus.tone} dot>
                {projectStatus.label}
              </Badge>
              <span className="text-[10px] text-muted">
                {faNum(projectMembers.length)} عضو پروژه
              </span>
            </div>
            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="text-[10px] text-muted">پیشرفت کلی پروژه</p>
                <p className="mt-1 text-[28px] font-bold leading-none tracking-tight text-ink">
                  {faNum(project.progress)}٪
                </p>
              </div>
              <span className="text-[9px] text-muted-soft">
                {faNum(completedTasks)} از {faNum(projectTasks.length)} وظیفه
              </span>
            </div>
            <Progress
              value={project.progress}
              className="mt-3 h-2.5"
              label={`پیشرفت پروژه ${project.title}`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-4">
            <div className="rounded-xl border border-line/80 bg-canvas/50 p-3">
              <span className="flex items-center gap-1.5 text-[9px] text-muted">
                <CalendarDays size={12} aria-hidden="true" />
                تاریخ تحویل
              </span>
              <p className="mt-2 text-[11px] font-semibold text-ink">
                {formatDate(project.dueDate, 'long')}
              </p>
              <p
                className={cn(
                  'mt-1 text-[9px]',
                  due.tone === 'danger' ? 'text-danger' : 'text-muted-soft',
                )}
              >
                {daysRemaining >= 0
                  ? `${faNum(daysRemaining)} روز تا تحویل`
                  : `${faNum(Math.abs(daysRemaining))} روز از موعد گذشته`}
              </p>
            </div>
            <div className="rounded-xl border border-line/80 bg-canvas/50 p-3">
              <span className="flex items-center gap-1.5 text-[9px] text-muted">
                <Circle size={11} aria-hidden="true" />
                وضعیت کارها
              </span>
              <p className="mt-2 text-[11px] font-semibold text-ink">
                {faNum(openTasks)} وظیفه باز
              </p>
              <p className="mt-1 text-[9px] text-muted-soft">
                از مجموع {faNum(projectTasks.length)} وظیفه
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-[9px] text-muted">
                <UsersRound size={12} aria-hidden="true" />
                اعضای تیم
              </p>
              <Link
                to="/team"
                className="text-[9px] font-medium text-brand transition-colors hover:text-brand-dark"
              >
                مدیریت
              </Link>
            </div>
            <ul className="mt-2 space-y-1.5">
              {projectMembers.slice(0, 3).map((member) => (
                <li key={member.id} className="flex items-center gap-2">
                  <Avatar
                    name={member.name}
                    accent={member.accent}
                    size="xs"
                    presence={member.presence}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[10px] font-medium text-ink">
                      {member.name}
                    </span>
                    <span className="block truncate text-[8px] text-muted">{member.role}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line/80 bg-canvas/35 px-5 py-3 text-[9px] text-muted-soft sm:px-6">
          <span>ایجادشده در {formatDate(project.createdAt, 'numeric')}</span>
          <span>آخرین به‌روزرسانی توسط {profile.name}</span>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <section className="surface-card p-5 lg:col-span-8 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-semibold text-ink">وظایف پروژه</h2>
              <p className="mt-1 text-[10px] text-muted">
                {faNum(projectTasks.length)} وظیفه در این پروژه ثبت شده است.
              </p>
            </div>
            <Button
              variant="soft"
              size="sm"
              onClick={() => setTaskModalOpen(true)}
              leadingIcon={<Plus size={14} aria-hidden="true" />}
            >
              افزودن
            </Button>
          </div>

          <div
            className="scrollbar-none mt-4 flex items-center gap-1.5 overflow-x-auto border-b border-line/80 pb-3"
            role="group"
            aria-label="فیلتر وضعیت وظایف"
          >
            <button
              type="button"
              aria-pressed={taskFilter === 'all'}
              onClick={() => setTaskFilter('all')}
              className={cn(
                'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-[10px] font-medium transition-colors',
                taskFilter === 'all'
                  ? 'bg-ink text-white'
                  : 'text-muted hover:bg-canvas hover:text-ink',
              )}
            >
              همه
              <span className="text-[8px] opacity-60">{faNum(projectTasks.length)}</span>
            </button>
            {TASK_STATUS_ORDER.map((status) => {
              const count = projectTasks.filter((task) => task.status === status).length
              return (
                <button
                  key={status}
                  type="button"
                  aria-pressed={taskFilter === status}
                  onClick={() => setTaskFilter(status)}
                  className={cn(
                    'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-[10px] font-medium transition-colors',
                    taskFilter === status
                      ? 'bg-ink text-white'
                      : 'text-muted hover:bg-canvas hover:text-ink',
                  )}
                >
                  {TASK_STATUS_META[status].label}
                  <span className="text-[8px] opacity-60">{faNum(count)}</span>
                </button>
              )
            })}
          </div>

          {filteredTasks.length > 0 ? (
            <div className="divide-y divide-line/65">
              {filteredTasks.map((task) => {
                const assignee = members.find((member) => member.id === task.assigneeId)
                const isDone = task.status === 'done'
                const dueDate = formatDueDate(task.dueDate)
                const priority = PRIORITY_META[task.priority]

                return (
                  <div key={task.id} className="flex items-start gap-3 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      aria-label={
                        isDone ? `بازگرداندن «${task.title}»` : `تکمیل «${task.title}»`
                      }
                      aria-pressed={isDone}
                      className={cn(
                        'mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25',
                        isDone
                          ? 'border-brand bg-brand text-white'
                          : 'border-line-strong text-transparent hover:border-brand/50 hover:text-brand/40',
                      )}
                    >
                      <Check size={11} strokeWidth={3} aria-hidden="true" />
                    </button>

                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          'text-[11px] font-medium text-ink',
                          isDone && 'text-muted line-through decoration-muted-soft/50',
                        )}
                      >
                        {task.title}
                      </p>
                      {task.description && (
                        <p className="mt-1 line-clamp-1 text-[9px] text-muted-soft">
                          {task.description}
                        </p>
                      )}
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[8px] text-muted-soft">
                        <Badge tone={priority.tone}>{priority.label}</Badge>
                        <span
                          className={cn(
                            dueDate.tone === 'danger' && !isDone ? 'text-danger' : undefined,
                          )}
                        >
                          {dueDate.label}
                        </span>
                      </div>
                    </div>

                    <div className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
                      <Badge tone={TASK_STATUS_META[task.status].tone}>
                        {TASK_STATUS_META[task.status].label}
                      </Badge>
                      {assignee && (
                        <span className="flex items-center gap-1.5">
                          <span className="text-[8px] text-muted-soft">{assignee.name}</span>
                          <Avatar
                            name={assignee.name}
                            accent={assignee.accent}
                            size="xs"
                            decorative
                          />
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 size={23} className="text-muted-soft/70" aria-hidden="true" />
              <p className="mt-3 text-[11px] font-medium text-ink">وظیفه‌ای پیدا نشد</p>
              <p className="mt-1 text-[9px] text-muted">
                {taskFilter === 'all'
                  ? 'اولین وظیفه این پروژه را اضافه کنید.'
                  : 'وظیفه‌ای با این وضعیت وجود ندارد.'}
              </p>
            </div>
          )}

          <div className="mt-3 flex items-center justify-between border-t border-line/70 pt-3">
            <span className="text-[9px] text-muted-soft">نمایش وظایف این پروژه</span>
            <Link
              to={`/tasks?project=${project.id}`}
              className="inline-flex items-center gap-1 text-[10px] font-medium text-brand transition-colors hover:text-brand-dark"
            >
              مشاهده در برد کامل
              <ChevronLeft size={12} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <aside className="space-y-4 lg:col-span-4">
          <section className="surface-card p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[13px] font-semibold text-ink">تیم پروژه</h2>
              <span className="text-[9px] text-muted">{faNum(projectMembers.length)} عضو</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {projectMembers.map((member) => (
                <li key={member.id}>
                  <Link
                    to={`/team?q=${encodeURIComponent(member.name)}`}
                    className="group flex items-center gap-2.5 rounded-xl px-1 py-1 transition-colors hover:bg-canvas/60"
                  >
                    <Avatar
                      name={member.name}
                      accent={member.accent}
                      size="sm"
                      presence={member.presence}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[10px] font-medium text-ink group-hover:text-brand">
                        {member.name}
                      </span>
                      <span className="block truncate text-[9px] text-muted">{member.role}</span>
                    </span>
                    <ChevronLeft
                      size={12}
                      className="text-muted-soft transition-transform group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <LinkButton
              to="/team"
              variant="secondary"
              size="sm"
              fullWidth
              className="mt-4"
            >
              مشاهده همه اعضا
            </LinkButton>
          </section>

          <section className="surface-card p-5">
            <h2 className="text-[13px] font-semibold text-ink">توزیع وظایف</h2>
            <p className="mt-1 text-[9px] text-muted">وضعیت کارهای این پروژه در یک نگاه</p>
            <ul className="mt-4 space-y-3">
              {TASK_STATUS_ORDER.map((status) => {
                const count = projectTasks.filter((task) => task.status === status).length
                const percentage =
                  projectTasks.length > 0
                    ? Math.round((count / projectTasks.length) * 100)
                    : 0
                return (
                  <li key={status}>
                    <div className="mb-1.5 flex items-center justify-between gap-2 text-[9px]">
                      <span className="text-muted">{TASK_STATUS_META[status].label}</span>
                      <span className="font-medium tabular-nums text-ink-soft">
                        {faNum(count)}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#edf0ea]">
                      <div
                        className={cn(
                          'h-full rounded-full transition-[width] duration-500',
                          status === 'done'
                            ? 'bg-[#3d8c70]'
                            : status === 'review'
                              ? 'bg-[#8b7ab3]'
                              : status === 'in-progress'
                                ? 'bg-[#5c93ae]'
                                : 'bg-[#ccb28d]',
                        )}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        </aside>
      </div>

      {editModalOpen && (
        <ProjectFormModal project={project} onClose={() => setEditModalOpen(false)} />
      )}
      {taskModalOpen && (
        <TaskFormModal
          projectIdPreset={project.id}
          onClose={() => setTaskModalOpen(false)}
        />
      )}
    </div>
  )
}
