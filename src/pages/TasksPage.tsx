import {
  CalendarDays,
  Check,
  LayoutGrid,
  ListFilter,
  Plus,
  Rows3,
  Search,
  SearchX,
  SquareCheckBig,
} from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '@/components/layout/PageHeader'
import { TaskCard } from '@/components/tasks/TaskCard'
import { TaskFormModal } from '@/components/tasks/TaskFormModal'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { Input, Select } from '@/components/ui/Field'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { usePersistentState } from '@/hooks/usePersistentState'
import { useSearchQuery } from '@/hooks/useSearchQuery'
import { useTaskToggle } from '@/hooks/useTaskToggle'
import { useWorkspace } from '@/hooks/useWorkspace'
import type { TaskStatus } from '@/types'
import { cn } from '@/utils/cn'
import {
  PRIORITY_META,
  TASK_STATUS_META,
  TASK_STATUS_ORDER,
} from '@/utils/constants'
import { faNum, formatDueDate } from '@/utils/date'

type TaskView = 'board' | 'list'

const viewOptions = [
  { value: 'board' as const, label: 'برد', icon: LayoutGrid },
  { value: 'list' as const, label: 'فهرست', icon: Rows3 },
]

export function TasksPage() {
  const { tasks, projects, members } = useWorkspace()
  const [searchParams, setSearchParams] = useSearchParams()
  const [view, setView] = usePersistentState<TaskView>('tasks-view', 'board')
  const [modalOpen, setModalOpen] = useState(false)
  const toggleTask = useTaskToggle()

  const { value: query, setValue: setQuery, commit: commitQuery } = useSearchQuery()
  const rawProject = searchParams.get('project')
  const rawAssignee = searchParams.get('assignee')
  const projectFilter =
    rawProject && projects.some((project) => project.id === rawProject) ? rawProject : 'all'
  const assigneeFilter =
    rawAssignee && members.some((member) => member.id === rawAssignee) ? rawAssignee : 'all'

  const normalizedQuery = query.trim().toLocaleLowerCase('fa-IR')
  const filteredTasks = tasks.filter((task) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${task.title} ${task.description}`
        .toLocaleLowerCase('fa-IR')
        .includes(normalizedQuery)
    const matchesProject = projectFilter === 'all' || task.projectId === projectFilter
    const matchesAssignee = assigneeFilter === 'all' || task.assigneeId === assigneeFilter
    return matchesQuery && matchesProject && matchesAssignee
  })

  const sortedTasks = [...filteredTasks].sort((first, second) => {
    const statusComparison =
      TASK_STATUS_ORDER.indexOf(first.status) - TASK_STATUS_ORDER.indexOf(second.status)
    if (statusComparison !== 0) return statusComparison
    return first.dueDate.localeCompare(second.dueDate)
  })

  const updateFilter = (key: string, value: string) => {
    setSearchParams(
      (current) => {
        const nextParams = new URLSearchParams(current)
        if (!value || value === 'all') {
          nextParams.delete(key)
        } else {
          nextParams.set(key, value)
        }
        return nextParams
      },
      { replace: true },
    )
  }

  const hasFilters =
    query.trim().length > 0 || projectFilter !== 'all' || assigneeFilter !== 'all'
  const clearFilters = () => {
    setQuery('')
    setSearchParams(new URLSearchParams(), { replace: true })
  }
  const openTasks = tasks.filter((task) => task.status !== 'done').length
  const doneTasks = tasks.length - openTasks

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader
        eyebrow="جریان کار تیم"
        title="وظایف"
        description="کارهای تیم را اولویت‌بندی کنید، وضعیتشان را ببینید و گام‌به‌گام به سرانجام برسانید."
        actions={
          <Button
            onClick={() => setModalOpen(true)}
            leadingIcon={<Plus size={16} aria-hidden="true" />}
          >
            وظیفه جدید
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-3 text-[10px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-[#5c93ae]" aria-hidden="true" />
          {faNum(openTasks)} وظیفه باز
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-[#3d8c70]" aria-hidden="true" />
          {faNum(doneTasks)} وظیفه تکمیل‌شده
        </span>
        <span className="text-muted-soft">·</span>
        <span>{faNum(tasks.length)} وظیفه در فضای کاری</span>
      </div>

      <section className="surface-card p-3" aria-label="ابزارهای وظایف">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="min-w-0 flex-1 xl:max-w-xs">
            <Input
              type="search"
              aria-label="جستجوی وظیفه"
              placeholder="جستجو در وظایف…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onBlur={commitQuery}
              leadingIcon={<Search size={15} aria-hidden="true" />}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-1 sm:items-center">
            <Select
              aria-label="فیلتر پروژه"
              value={projectFilter}
              onChange={(event) => updateFilter('project', event.target.value)}
              containerClassName="min-w-0 sm:w-44"
              className="h-11 bg-canvas/35 text-[10px]"
            >
              <option value="all">همه پروژه‌ها</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.title}
                </option>
              ))}
            </Select>

            <Select
              aria-label="فیلتر مسئول"
              value={assigneeFilter}
              onChange={(event) => updateFilter('assignee', event.target.value)}
              containerClassName="min-w-0 sm:w-40"
              className="h-11 bg-canvas/35 text-[10px]"
            >
              <option value="all">همه اعضا</option>
              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex items-center justify-between gap-2 border-line xl:border-s xl:ps-3">
            <span className="flex items-center gap-1 text-[9px] text-muted-soft xl:hidden">
              <ListFilter size={12} aria-hidden="true" />
              نمای کاری
            </span>
            <SegmentedControl
              options={viewOptions}
              value={view}
              onChange={setView}
              ariaLabel="نوع نمایش وظایف"
            />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[10px] text-muted">
          <span className="font-semibold text-ink">{faNum(filteredTasks.length)}</span>{' '}
          وظیفه {hasFilters ? 'با فیلترهای فعلی' : 'در فضای کاری'} پیدا شد
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-[10px] font-medium text-brand transition-colors hover:text-brand-dark"
          >
            پاک کردن فیلترها
          </button>
        )}
      </div>

      {sortedTasks.length === 0 ? (
        <div className="surface-card">
          <EmptyState
            icon={hasFilters ? SearchX : SquareCheckBig}
            title={hasFilters ? 'وظیفه‌ای پیدا نشد' : 'هنوز وظیفه‌ای ندارید'}
            description={
              hasFilters
                ? 'عبارت جستجو یا فیلترها را تغییر دهید تا نتایج بیشتری ببینید.'
                : 'اولین وظیفه را اضافه کنید و جریان کار تیم را به حرکت درآورید.'
            }
            action={
              hasFilters ? (
                <Button variant="secondary" onClick={clearFilters}>
                  پاک کردن فیلترها
                </Button>
              ) : (
                <Button
                  onClick={() => setModalOpen(true)}
                  leadingIcon={<Plus size={15} aria-hidden="true" />}
                >
                  افزودن وظیفه
                </Button>
              )
            }
          />
        </div>
      ) : view === 'board' ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {TASK_STATUS_ORDER.map((status: TaskStatus) => {
            const columnTasks = sortedTasks.filter((task) => task.status === status)
            const meta = TASK_STATUS_META[status]
            const dotColor =
              status === 'done'
                ? 'bg-[#3d8c70]'
                : status === 'in-progress'
                  ? 'bg-[#5c93ae]'
                  : status === 'review'
                    ? 'bg-[#8b7ab3]'
                    : 'bg-[#b7b4aa]'

            return (
              <section
                key={status}
                className="flex flex-col rounded-2xl border border-line/70 bg-[#f7f8f4]/75 p-2.5"
                aria-label={`ستون ${meta.label}`}
              >
                <header className="flex items-center justify-between gap-2 px-1 py-2">
                  <div className="flex items-center gap-2">
                    <span className={cn('size-2 rounded-full', dotColor)} aria-hidden="true" />
                    <h2 className="text-[11px] font-semibold text-ink">{meta.label}</h2>
                    <span className="flex size-5 items-center justify-center rounded-md bg-surface text-[8px] font-semibold text-muted shadow-[0_1px_2px_rgba(25,39,32,0.06)]">
                      {faNum(columnTasks.length)}
                    </span>
                  </div>
                  <span className="text-[8px] text-muted-soft">
                    {faNum(
                      tasks.filter((task) => task.status === status).length,
                    )}{' '}
                    کل
                  </span>
                </header>

                <div className="mt-1 flex flex-1 flex-col gap-2.5">
                  {columnTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      project={projects.find((project) => project.id === task.projectId)}
                      assignee={members.find((member) => member.id === task.assigneeId)}
                      onToggle={toggleTask}
                    />
                  ))}
                  {columnTasks.length === 0 && (
                    <div className="flex min-h-28 flex-col items-center justify-center rounded-xl border border-dashed border-line-strong/80 px-4 py-8 text-center">
                      <p className="text-[9px] font-medium text-muted">وظیفه‌ای این‌جا نیست</p>
                      <p className="mt-1 text-[8px] leading-5 text-muted-soft">
                        کارهای این مرحله تکمیل شده‌اند.
                      </p>
                    </div>
                  )}
                </div>
              </section>
            )
          })}
        </div>
      ) : (
        <div className="surface-card overflow-hidden">
          <div className="hidden grid-cols-[minmax(0,1fr)_100px_92px_130px_88px] items-center gap-3 border-b border-line/80 bg-canvas/45 px-5 py-3 text-[9px] font-medium text-muted-soft lg:grid">
            <span>وظیفه</span>
            <span>وضعیت</span>
            <span>اولویت</span>
            <span>مسئول</span>
            <span>سررسید</span>
          </div>
          <div className="divide-y divide-line/65">
            {sortedTasks.map((task) => {
              const project = projects.find((item) => item.id === task.projectId)
              const assignee = members.find((member) => member.id === task.assigneeId)
              const statusMeta = TASK_STATUS_META[task.status]
              const priorityMeta = PRIORITY_META[task.priority]
              const due = formatDueDate(task.dueDate)
              const isDone = task.status === 'done'

              return (
                <div
                  key={task.id}
                  className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-canvas/35 sm:px-5 lg:grid lg:grid-cols-[minmax(0,1fr)_100px_92px_130px_88px]"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-2.5">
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
                    <div className="min-w-0">
                      <p
                        className={cn(
                          'truncate text-[11px] font-medium text-ink',
                          isDone && 'text-muted line-through decoration-muted-soft/50',
                        )}
                      >
                        {task.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-[9px] text-muted">
                        <span className="truncate">{project?.title}</span>
                        <span className="lg:hidden">
                          <Badge tone={statusMeta.tone}>{statusMeta.label}</Badge>
                        </span>
                        <span className="flex items-center gap-1 lg:hidden">
                          <CalendarDays size={10} aria-hidden="true" />
                          {due.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="hidden lg:block">
                    <Badge tone={statusMeta.tone}>{statusMeta.label}</Badge>
                  </div>
                  <div className="hidden lg:block">
                    <Badge tone={priorityMeta.tone}>{priorityMeta.label}</Badge>
                  </div>
                  <div className="hidden items-center gap-2 lg:flex">
                    {assignee ? (
                      <>
                        <Avatar
                          name={assignee.name}
                          accent={assignee.accent}
                          size="xs"
                          decorative
                        />
                        <span className="truncate text-[9px] text-muted">
                          {assignee.name.split(' ')[0]}
                        </span>
                      </>
                    ) : (
                      <span className="text-[9px] text-muted-soft">—</span>
                    )}
                  </div>
                  <div className="hidden lg:block">
                    <span
                      className={cn(
                        'text-[9px]',
                        due.tone === 'danger' && !isDone ? 'text-danger' : 'text-muted',
                      )}
                    >
                      {due.label}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 lg:hidden">
                    {assignee && (
                      <Avatar
                        name={assignee.name}
                        accent={assignee.accent}
                        size="xs"
                        decorative
                      />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {modalOpen && (
        <TaskFormModal
          projectIdPreset={projectFilter !== 'all' ? projectFilter : undefined}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  )
}
