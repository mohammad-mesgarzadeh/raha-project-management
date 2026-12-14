import { CalendarDays, Check, Circle, MoreHorizontal } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import type { Member, Project, Task } from '@/types'
import { cn } from '@/utils/cn'
import { ACCENT_STYLES, PRIORITY_META } from '@/utils/constants'
import { formatDueDate } from '@/utils/date'

interface TaskCardProps {
  task: Task
  project?: Project
  assignee?: Member
  onToggle: (taskId: string) => void
}

export function TaskCard({ task, project, assignee, onToggle }: TaskCardProps) {
  const priority = PRIORITY_META[task.priority]
  const due = formatDueDate(task.dueDate)
  const isDone = task.status === 'done'
  const accent = project ? ACCENT_STYLES[project.accent] : undefined

  return (
    <article
      className={cn(
        'group relative rounded-2xl border border-line/90 bg-surface p-3.5 shadow-[0_1px_2px_rgba(25,39,32,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_16px_28px_-22px_rgba(25,39,32,0.28)]',
        isDone && 'bg-[#fbfcfa]',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <Badge tone={priority.tone}>{priority.label}</Badge>
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          aria-label={isDone ? `بازگرداندن «${task.title}» به وظایف جاری` : `تکمیل «${task.title}»`}
          aria-pressed={isDone}
          className={cn(
            'inline-flex size-6 items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25',
            isDone
              ? 'border-brand bg-brand text-white'
              : 'border-line-strong bg-surface text-transparent hover:border-brand/50 hover:text-brand/40',
          )}
        >
          {isDone ? <Check size={13} strokeWidth={2.6} aria-hidden="true" /> : <Circle size={12} aria-hidden="true" />}
        </button>
      </div>

      <h3
        className={cn(
          'mt-3 line-clamp-2 text-[12px] font-medium leading-6 text-ink',
          isDone && 'text-muted line-through decoration-muted-soft/50',
        )}
      >
        {task.title}
      </h3>

      {project && (
        <div className="mt-2 flex items-center gap-1.5">
          <span
            className={cn('size-1.5 rounded-full', accent?.swatch ?? 'bg-muted-soft')}
            aria-hidden="true"
          />
          <span className="truncate text-[9px] text-muted">{project.title}</span>
        </div>
      )}

      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-line/65 pt-3">
        <div className="flex min-w-0 items-center gap-1.5">
          {assignee ? (
            <>
              <Avatar name={assignee.name} accent={assignee.accent} size="xs" decorative />
              <span className="truncate text-[9px] text-muted">{assignee.name}</span>
            </>
          ) : (
            <span className="text-[9px] text-muted-soft">بدون مسئول</span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span
            className={cn(
              'flex items-center gap-1 text-[9px]',
              due.tone === 'danger' && !isDone
                ? 'text-danger'
                : due.tone === 'warning' && !isDone
                  ? 'text-[#a06c28]'
                  : 'text-muted-soft',
            )}
          >
            <CalendarDays size={11} aria-hidden="true" />
            {due.label}
          </span>
          <MoreHorizontal size={13} className="text-muted-soft/50" aria-hidden="true" />
        </div>
      </div>
    </article>
  )
}

interface TaskInlineRowProps {
  task: Task
  project?: Project
  assignee?: Member
  onToggle: (taskId: string) => void
  compact?: boolean
}

export function TaskInlineRow({
  task,
  project,
  assignee,
  onToggle,
  compact = false,
}: TaskInlineRowProps) {
  const isDone = task.status === 'done'
  const priority = PRIORITY_META[task.priority]
  const due = formatDueDate(task.dueDate)

  return (
    <div
      className={cn(
        'group flex items-center gap-3',
        compact ? 'py-2.5' : 'rounded-xl px-2 py-3 transition-colors hover:bg-canvas/80',
      )}
    >
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={isDone ? `بازگرداندن «${task.title}»` : `تکمیل «${task.title}»`}
        aria-pressed={isDone}
        className={cn(
          'inline-flex size-5 shrink-0 items-center justify-center rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25',
          isDone
            ? 'border-brand bg-brand text-white'
            : 'border-line-strong text-transparent hover:border-brand/50 hover:text-brand/50',
        )}
      >
        <Check size={11} strokeWidth={3} aria-hidden="true" />
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            'truncate text-[11px] font-medium text-ink',
            isDone && 'text-muted line-through decoration-muted-soft/50',
          )}
        >
          {task.title}
        </p>
        <div className="mt-0.5 flex items-center gap-2 text-[9px] text-muted-soft">
          {project && <span className="truncate">{project.title}</span>}
          {project && <span className="size-0.5 rounded-full bg-muted-soft" aria-hidden="true" />}
          <span className={cn(due.tone === 'danger' && !isDone && 'text-danger')}>
            {due.label}
          </span>
        </div>
      </div>

      <div className="hidden shrink-0 items-center gap-2 sm:flex">
        <Badge tone={priority.tone} className="hidden md:inline-flex">
          {priority.label}
        </Badge>
        {assignee && <Avatar name={assignee.name} accent={assignee.accent} size="xs" decorative />}
      </div>
    </div>
  )
}
