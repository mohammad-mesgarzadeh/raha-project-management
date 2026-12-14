import type { Member, Project, Task } from '@/types'
import { PRIORITY_META, TASK_STATUS_META } from './constants'
import { formatDate } from './date'

function escapeCsvValue(value: string): string {
  return `"${value.replaceAll('"', '""')}"`
}

export function downloadTasksCsv(
  tasks: Task[],
  projects: Project[],
  members: Member[],
): void {
  const rows = tasks.map((task) => {
    const project = projects.find((item) => item.id === task.projectId)
    const assignee = members.find((item) => item.id === task.assigneeId)

    return [
      task.title,
      project?.title ?? '—',
      assignee?.name ?? '—',
      TASK_STATUS_META[task.status].label,
      PRIORITY_META[task.priority].label,
      formatDate(task.dueDate, 'numeric'),
    ]
      .map(escapeCsvValue)
      .join(',')
  })

  const header = ['عنوان وظیفه', 'پروژه', 'مسئول', 'وضعیت', 'اولویت', 'سررسید']
    .map(escapeCsvValue)
    .join(',')

  const csv = `\uFEFF${header}\n${rows.join('\n')}`
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `raha-tasks-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}
