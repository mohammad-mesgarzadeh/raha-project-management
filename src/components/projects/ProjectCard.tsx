import { CalendarDays, ChevronLeft, FolderKanban } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AvatarGroup } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Progress } from '@/components/ui/Progress'
import type { Member, Project } from '@/types'
import { cn } from '@/utils/cn'
import { ACCENT_STYLES, PROJECT_STATUS_META } from '@/utils/constants'
import { faNum, formatDueDate } from '@/utils/date'

interface ProjectCardProps {
  project: Project
  members: Member[]
  openTaskCount: number
}

export function ProjectCard({ project, members, openTaskCount }: ProjectCardProps) {
  const accent = ACCENT_STYLES[project.accent]
  const status = PROJECT_STATUS_META[project.status]
  const due = formatDueDate(project.dueDate)
  const projectMembers = project.memberIds
    .map((memberId) => members.find((member) => member.id === memberId))
    .filter((member): member is Member => Boolean(member))
    .map((member) => ({ id: member.id, name: member.name, accent: member.accent }))

  return (
    <Link
      to={`/projects/${project.id}`}
      aria-label={`مشاهده پروژه ${project.title}`}
      className="surface-card surface-card-hover group flex flex-col p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            'flex size-11 items-center justify-center rounded-[14px] border',
            accent.soft,
            accent.text,
            accent.border,
          )}
        >
          <FolderKanban size={19} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <Badge tone={status.tone} dot>
          {status.label}
        </Badge>
      </div>

      <div className="mt-4 flex-1">
        <h3 className="text-[15px] font-semibold leading-7 text-ink transition-colors group-hover:text-brand">
          {project.title}
        </h3>
        <p className="mt-1 line-clamp-2 min-h-10 text-[11px] leading-6 text-muted">
          {project.description}
        </p>
      </div>

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-[10px] text-muted">پیشرفت پروژه</span>
          <span className="text-[10px] font-semibold tabular-nums text-ink-soft">
            {faNum(project.progress)}٪
          </span>
        </div>
        <Progress value={project.progress} label={`پیشرفت ${project.title}`} />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-line/75 pt-3.5">
        <AvatarGroup people={projectMembers} max={3} size="sm" />
        <div className="flex items-center gap-3">
          <span className="text-[9px] text-muted">
            {faNum(openTaskCount)} وظیفه باز
          </span>
          <span
            className={cn(
              'flex items-center gap-1 text-[9px]',
              due.tone === 'danger'
                ? 'text-danger'
                : due.tone === 'warning'
                  ? 'text-[#a06c28]'
                  : 'text-muted',
            )}
          >
            <CalendarDays size={12} aria-hidden="true" />
            {due.label}
          </span>
          <ChevronLeft
            size={14}
            className="text-muted-soft transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-brand"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  )
}
