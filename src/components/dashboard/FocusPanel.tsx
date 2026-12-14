import { ArrowUpLeft, Check, Circle, Crosshair, ListChecks } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project, Task } from '@/types'
import { cn } from '@/utils/cn'
import { PRIORITY_META } from '@/utils/constants'
import { faNum, formatDueDate } from '@/utils/date'

interface FocusPanelProps {
  score: number
  tasks: Task[]
  projects: Project[]
  onToggleTask: (taskId: string) => void
}

export function FocusPanel({ score, tasks, projects, onToggleTask }: FocusPanelProps) {
  const angle = Math.min(100, Math.max(0, score)) * 3.6

  return (
    <section className="dashboard-hero flex h-full flex-col rounded-panel border border-[#2b5547] p-5 text-white shadow-[0_24px_55px_-34px_rgba(12,48,37,0.75)] sm:p-6">
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div>
          <p className="text-[9px] font-medium tracking-wide text-white/40">تصویر امروز</p>
          <h2 className="mt-1 text-[15px] font-semibold text-white">تمرکز تیم</h2>
        </div>
        <span className="flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-[#c8dfd4]">
          <Crosshair size={17} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>

      <div className="relative z-10 mt-5 flex items-center gap-4">
        <div
          className="flex size-[82px] shrink-0 items-center justify-center rounded-full p-[6px]"
          style={{
            background: `conic-gradient(#9acdb7 0deg, #9acdb7 ${angle}deg, rgba(255,255,255,0.1) ${angle}deg, rgba(255,255,255,0.1) 360deg)`,
          }}
          role="img"
          aria-label={`امتیاز تمرکز تیم ${faNum(score)} درصد`}
        >
          <div className="flex size-full flex-col items-center justify-center rounded-full bg-[#173d31]">
            <span className="text-lg font-bold leading-none">{faNum(score)}٪</span>
            <span className="mt-1 text-[7px] text-white/35">امتیاز</span>
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-white/85">نرخ تحویل به‌موقع</p>
          <p className="mt-1 text-[9px] leading-5 text-white/40">
            بر اساس فعالیت و وظایف هفت روز گذشته تیم.
          </p>
          <span className="mt-2.5 inline-flex items-center gap-1 rounded-md bg-white/[0.07] px-1.5 py-1 text-[8px] font-medium text-[#b8d9ca]">
            <span className="size-1 rounded-full bg-[#9acdb7]" aria-hidden="true" />
            روند رو به رشد
          </span>
        </div>
      </div>

      <div className="relative z-10 mt-5 border-t border-white/10 pt-4">
        <div className="mb-1 flex items-center justify-between gap-2">
          <h3 className="text-[10px] font-medium text-white/55">اولویت‌های نزدیک</h3>
          <Link
            to="/tasks"
            className="inline-flex items-center gap-1 text-[9px] text-white/40 transition-colors hover:text-white"
          >
            همه وظایف
            <ArrowUpLeft size={11} aria-hidden="true" />
          </Link>
        </div>

        {tasks.length === 0 ? (
          <div className="flex flex-col items-center py-5 text-center">
            <Check size={18} className="text-[#9acdb7]" aria-hidden="true" />
            <p className="mt-2 text-[10px] text-white/55">همه کارهای مهم امروز انجام شده‌اند.</p>
          </div>
        ) : (
          <ul className="space-y-0.5">
            {tasks.slice(0, 3).map((task) => {
              const isDone = task.status === 'done'
              const project = projects.find((item) => item.id === task.projectId)
              const due = formatDueDate(task.dueDate)
              const priority = PRIORITY_META[task.priority]

              return (
                <li
                  key={task.id}
                  className="group flex items-center gap-2.5 rounded-lg px-1 py-2 transition-colors hover:bg-white/[0.045]"
                >
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    aria-label={isDone ? `بازگرداندن «${task.title}»` : `تکمیل «${task.title}»`}
                    aria-pressed={isDone}
                    className={cn(
                      'flex size-[18px] shrink-0 items-center justify-center rounded-full border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40',
                      isDone
                        ? 'border-[#9acdb7] bg-[#9acdb7] text-[#173d31]'
                        : 'border-white/25 text-transparent hover:border-white/60',
                    )}
                  >
                    {isDone ? (
                      <Check size={10} strokeWidth={3} aria-hidden="true" />
                    ) : (
                      <Circle size={8} aria-hidden="true" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        'truncate text-[10px] font-medium text-white/85',
                        isDone && 'text-white/35 line-through',
                      )}
                    >
                      {task.title}
                    </p>
                    <p className="mt-0.5 truncate text-[8px] text-white/30">
                      {project?.title ?? 'بدون پروژه'}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'shrink-0 rounded-md px-1.5 py-0.5 text-[7px] font-medium',
                      task.priority === 'urgent' || task.priority === 'high'
                        ? 'bg-[#d9a36b]/15 text-[#e8c59b]'
                        : 'bg-white/[0.05] text-white/35',
                    )}
                    title={`اولویت ${priority.label} · ${due.label}`}
                  >
                    {due.label}
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <div className="relative z-10 mt-auto pt-4">
        <Link
          to="/tasks"
          className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.055] text-[10px] font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
        >
          <ListChecks size={14} aria-hidden="true" />
          مشاهده برد وظایف
        </Link>
      </div>
    </section>
  )
}
