import { FolderPlus, FolderSearch, Plus, Search, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { ProjectFormModal } from '@/components/projects/ProjectFormModal'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { Input, Select } from '@/components/ui/Field'
import { useWorkspace } from '@/hooks/useWorkspace'
import type { ProjectStatus } from '@/types'
import { cn } from '@/utils/cn'
import { PROJECT_STATUS_META } from '@/utils/constants'
import { faNum } from '@/utils/date'

type ProjectStatusFilter = ProjectStatus | 'all'
type SortOption = 'recent' | 'progress' | 'due'

const statusFilters: Array<{ value: ProjectStatusFilter; label: string }> = [
  { value: 'all', label: 'همه' },
  { value: 'active', label: PROJECT_STATUS_META.active.label },
  { value: 'planning', label: PROJECT_STATUS_META.planning.label },
  { value: 'completed', label: PROJECT_STATUS_META.completed.label },
  { value: 'on-hold', label: PROJECT_STATUS_META['on-hold'].label },
]

export function ProjectsPage() {
  const { projects, tasks, members } = useWorkspace()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<ProjectStatusFilter>('all')
  const [sortOption, setSortOption] = useState<SortOption>('recent')
  const [modalOpen, setModalOpen] = useState(false)

  const normalizedQuery = query.trim().toLocaleLowerCase('fa-IR')
  const filteredProjects = projects
    .filter((project) => {
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${project.title} ${project.description}`
          .toLocaleLowerCase('fa-IR')
          .includes(normalizedQuery)
      return matchesStatus && matchesQuery
    })
    .sort((first, second) => {
      if (sortOption === 'progress') return second.progress - first.progress
      if (sortOption === 'due') return first.dueDate.localeCompare(second.dueDate)
      return second.createdAt.localeCompare(first.createdAt)
    })

  const hasFilters = query.length > 0 || statusFilter !== 'all'
  const resetFilters = () => {
    setQuery('')
    setStatusFilter('all')
  }

  const statusCount = (value: ProjectStatusFilter) =>
    value === 'all'
      ? projects.length
      : projects.filter((project) => project.status === value).length

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="مدیریت پروژه‌ها"
        title="پروژه‌ها"
        description="همه طرح‌ها و اهداف تیم را در یک نگاه ببینید و مسیر پیشرفتشان را دنبال کنید."
        actions={
          <Button
            onClick={() => setModalOpen(true)}
            leadingIcon={<Plus size={16} aria-hidden="true" />}
          >
            پروژه جدید
          </Button>
        }
      />

      <section className="surface-card p-3" aria-label="ابزارهای فیلتر پروژه‌ها">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="min-w-0 flex-1 lg:max-w-xs">
            <Input
              type="search"
              aria-label="جستجوی پروژه"
              placeholder="جستجو در پروژه‌ها…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              leadingIcon={<Search size={15} aria-hidden="true" />}
            />
          </div>

          <div
            className="scrollbar-none -mx-0.5 flex flex-1 items-center gap-1.5 overflow-x-auto px-0.5"
            role="group"
            aria-label="فیلتر وضعیت پروژه"
          >
            {statusFilters.map((filter) => {
              const isActive = statusFilter === filter.value
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setStatusFilter(filter.value)}
                  className={cn(
                    'inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-3 text-[10px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25',
                    isActive
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-muted hover:bg-canvas hover:text-ink',
                  )}
                >
                  {filter.label}
                  <span
                    className={cn(
                      'rounded-md px-1 py-0.5 text-[8px] tabular-nums',
                      isActive ? 'bg-white/15 text-white/75' : 'bg-canvas text-muted-soft',
                    )}
                  >
                    {faNum(statusCount(filter.value))}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2 border-line lg:border-s lg:ps-3">
            <SlidersHorizontal size={14} className="hidden text-muted-soft sm:block" aria-hidden="true" />
            <Select
              aria-label="ترتیب نمایش پروژه‌ها"
              value={sortOption}
              onChange={(event) => setSortOption(event.target.value as SortOption)}
              containerClassName="w-36"
              className="h-9 bg-canvas/40 text-[10px]"
            >
              <option value="recent">تازه‌ترین</option>
              <option value="due">نزدیک‌ترین تحویل</option>
              <option value="progress">بیشترین پیشرفت</option>
            </Select>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[10px] text-muted">
          <span className="font-semibold text-ink">{faNum(filteredProjects.length)}</span>{' '}
          پروژه {hasFilters ? 'با فیلترهای فعلی' : 'در فضای کاری'} پیدا شد
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-[10px] font-medium text-brand transition-colors hover:text-brand-dark"
          >
            پاک کردن فیلترها
          </button>
        )}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              members={members}
              openTaskCount={
                tasks.filter(
                  (task) => task.projectId === project.id && task.status !== 'done',
                ).length
              }
            />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="surface-card">
          <EmptyState
            icon={FolderPlus}
            title="اولین پروژه را بسازید"
            description="با ساخت یک پروژه، وظایف، اعضا و پیشرفت کارها را در یک‌جا مدیریت کنید."
            action={
              <Button onClick={() => setModalOpen(true)} leadingIcon={<Plus size={15} />}>
                ساخت پروژه
              </Button>
            }
          />
        </div>
      ) : (
        <div className="surface-card">
          <EmptyState
            icon={FolderSearch}
            title="پروژه‌ای پیدا نشد"
            description="با عبارت یا فیلترهای دیگری جستجو کنید. فیلترها را پاک کنید تا همه پروژه‌ها را ببینید."
            action={
              <Button variant="secondary" onClick={resetFilters}>
                پاک کردن فیلترها
              </Button>
            }
          />
        </div>
      )}

      {modalOpen && <ProjectFormModal onClose={() => setModalOpen(false)} />}
    </div>
  )
}
