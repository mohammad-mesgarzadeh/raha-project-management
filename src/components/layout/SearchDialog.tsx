import {
  ArrowDown,
  ArrowUp,
  Building2,
  CornerDownLeft,
  FolderKanban,
  ListChecks,
  Search,
  SearchX,
  UsersRound,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { useDialogFocus } from '@/hooks/useDialogFocus'
import { useWorkspace } from '@/hooks/useWorkspace'
import type { ProjectAccent } from '@/types'
import { cn } from '@/utils/cn'
import { PROJECT_STATUS_META } from '@/utils/constants'
import { faNum } from '@/utils/date'

interface SearchDialogProps {
  onClose: () => void
}

type SearchGroup = 'پروژه‌ها' | 'وظایف' | 'همکاران'

interface SearchEntry {
  id: string
  group: SearchGroup
  title: string
  meta: string
  to: string
  accent?: ProjectAccent
  icon: typeof FolderKanban
}

const groupIcons: Record<SearchGroup, typeof FolderKanban> = {
  'پروژه‌ها': FolderKanban,
  'وظایف': ListChecks,
  'همکاران': UsersRound,
}

function normalize(value: string): string {
  return value.toLocaleLowerCase('fa-IR').replaceAll('ي', 'ی').replaceAll('ك', 'ک')
}

export function SearchDialog({ onClose }: SearchDialogProps) {
  const navigate = useNavigate()
  const { projects, tasks, members } = useWorkspace()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const dialogRef = useDialogFocus<HTMLDivElement>(true, onClose)

  const entries = useMemo<SearchEntry[]>(() => {
    const projectEntries: SearchEntry[] = projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'پروژه‌ها',
      title: project.title,
      meta: `${PROJECT_STATUS_META[project.status].label} · پیشرفت ${faNum(project.progress)}٪`,
      to: `/projects/${project.id}`,
      accent: project.accent,
      icon: FolderKanban,
    }))

    const taskEntries: SearchEntry[] = tasks
      .filter((task) => task.status !== 'done')
      .map((task) => {
        const project = projects.find((item) => item.id === task.projectId)
        return {
          id: `task-${task.id}`,
          group: 'وظایف',
          title: task.title,
          meta: project ? `در پروژه ${project.title}` : 'وظیفه بدون پروژه',
          to: `/tasks?q=${encodeURIComponent(task.title)}`,
          icon: ListChecks,
        }
      })

    const memberEntries: SearchEntry[] = members.map((member) => ({
      id: `member-${member.id}`,
      group: 'همکاران',
      title: member.name,
      meta: `${member.role} · ${member.department}`,
      to: `/team?q=${encodeURIComponent(member.name)}`,
      accent: member.accent,
      icon: UsersRound,
    }))

    return [...projectEntries, ...taskEntries, ...memberEntries]
  }, [members, projects, tasks])

  const results = useMemo(() => {
    const normalizedQuery = normalize(query.trim())
    const filtered = normalizedQuery
      ? entries.filter((entry) =>
          normalize(`${entry.title} ${entry.meta}`).includes(normalizedQuery),
        )
      : entries

    const limit = normalizedQuery ? 5 : 3
    return (['پروژه‌ها', 'وظایف', 'همکاران'] as SearchGroup[]).flatMap((group) =>
      filtered.filter((entry) => entry.group === group).slice(0, limit),
    )
  }, [entries, query])

  useEffect(() => {
    const container = dialogRef.current
    const activeElement = container?.querySelector<HTMLElement>(
      `[data-result-index="${activeIndex}"]`,
    )
    activeElement?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, dialogRef, query])

  const openEntry = (entry: SearchEntry | undefined) => {
    if (!entry) return
    onClose()
    navigate(entry.to)
  }

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((current) => (current + 1) % results.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((current) => (current - 1 + results.length) % results.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      openEntry(results[activeIndex])
    }
  }

  const groups: SearchGroup[] = ['پروژه‌ها', 'وظایف', 'همکاران']
  const hasQuery = query.trim().length > 0

  return createPortal(
    <div
      className="modal-backdrop fixed inset-0 z-[95] flex items-start justify-center bg-[#0a1c16]/45 px-3 pt-[10vh] backdrop-blur-[6px] sm:px-6 sm:pt-[14vh]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="جستجو در فضای کاری"
        tabIndex={-1}
        className="modal-panel flex max-h-[min(620px,78svh)] w-full max-w-[610px] flex-col overflow-hidden rounded-[24px] border border-line bg-surface shadow-[0_36px_110px_-28px_rgba(8,29,22,0.5)] outline-none"
      >
        <div className="flex items-center gap-3 border-b border-line/80 px-4 py-3.5 sm:px-5">
          <Search size={19} className="shrink-0 text-brand" aria-hidden="true" />
          <input
            data-autofocus
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="پروژه، وظیفه یا همکار را جستجو کنید…"
            aria-label="متن جستجو"
            className="h-8 min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted-soft/75"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن جستجو"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-2 py-3">
          {results.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-14 text-center">
              <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-canvas text-muted-soft">
                <SearchX size={21} aria-hidden="true" />
              </div>
              <p className="text-sm font-semibold text-ink">نتیجه‌ای پیدا نشد</p>
              <p className="mt-1.5 text-xs text-muted">
                عبارت دیگری را امتحان کنید یا نام پروژه را جستجو کنید.
              </p>
            </div>
          ) : (
            groups.map((group) => {
              const groupEntries = results.filter((entry) => entry.group === group)
              if (groupEntries.length === 0) return null
              const GroupIcon = groupIcons[group]

              return (
                <section key={group} className="mb-1.5 last:mb-0">
                  <h3 className="flex items-center gap-1.5 px-3 py-2 text-[9px] font-semibold tracking-[0.08em] text-muted-soft">
                    <GroupIcon size={12} aria-hidden="true" />
                    {group}
                  </h3>
                  <ul>
                    {groupEntries.map((entry) => {
                      const resultIndex = results.findIndex((item) => item.id === entry.id)
                      const isActive = resultIndex === activeIndex
                      const Icon = entry.icon

                      return (
                        <li key={entry.id}>
                          <button
                            type="button"
                            data-result-index={resultIndex}
                            onMouseEnter={() => setActiveIndex(resultIndex)}
                            onClick={() => openEntry(entry)}
                            className={cn(
                              'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors focus-visible:outline-none',
                              isActive ? 'bg-brand-soft/75' : 'hover:bg-canvas',
                            )}
                          >
                            <span
                              className={cn(
                                'flex size-8 shrink-0 items-center justify-center rounded-[10px]',
                                entry.accent
                                  ? 'bg-surface text-brand shadow-[0_1px_3px_rgba(20,45,35,0.08)]'
                                  : 'bg-canvas text-muted',
                                isActive && 'border border-brand/10',
                              )}
                            >
                              <Icon size={14} aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[12px] font-medium text-ink">
                                {entry.title}
                              </span>
                              <span className="mt-0.5 block truncate text-[10px] text-muted">
                                {entry.meta}
                              </span>
                            </span>
                            {isActive && (
                              <CornerDownLeft
                                size={13}
                                className="shrink-0 text-brand/60"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              )
            })
          )}
        </div>

        <footer className="flex items-center justify-between gap-4 border-t border-line bg-canvas/50 px-4 py-2.5 text-[9px] text-muted-soft">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="inline-flex size-5 items-center justify-center rounded-md border border-line bg-surface">
                <ArrowUp size={10} aria-hidden="true" />
              </kbd>
              <kbd className="inline-flex size-5 items-center justify-center rounded-md border border-line bg-surface">
                <ArrowDown size={10} aria-hidden="true" />
              </kbd>
              حرکت
            </span>
            <span className="flex items-center gap-1">
              <kbd className="flex h-5 items-center rounded-md border border-line bg-surface px-1.5">
                <CornerDownLeft size={10} aria-hidden="true" />
              </kbd>
              انتخاب
            </span>
          </div>
          <span className="hidden items-center gap-1.5 sm:flex">
            <Building2 size={11} aria-hidden="true" />
            {hasQuery ? `${faNum(results.length)} نتیجه` : 'پیشنهادهای فضای کاری'}
          </span>
          <span className="sm:hidden">
            <kbd className="rounded-md border border-line bg-surface px-1.5 py-0.5">Esc</kbd>
            بستن
          </span>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
