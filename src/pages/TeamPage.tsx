import {
  CheckCircle2,
  ListChecks,
  Mail,
  Search,
  SearchX,
  UserPlus,
  UsersRound,
} from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PageHeader } from '@/components/layout/PageHeader'
import { InviteMemberModal } from '@/components/team/InviteMemberModal'
import { Avatar, AvatarGroup } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { Input } from '@/components/ui/Field'
import { LinkButton } from '@/components/ui/LinkButton'
import { Progress } from '@/components/ui/Progress'
import { useSearchQuery } from '@/hooks/useSearchQuery'
import { useWorkspace } from '@/hooks/useWorkspace'
import { cn } from '@/utils/cn'
import {
  ACCENT_STYLES,
  DEPARTMENT_OPTIONS,
  PRESENCE_META,
} from '@/utils/constants'
import { faNum } from '@/utils/date'

const departmentFilters = ['همه', ...DEPARTMENT_OPTIONS] as const

export function TeamPage() {
  const { members, tasks } = useWorkspace()
  const [, setSearchParams] = useSearchParams()
  const [department, setDepartment] = useState<(typeof departmentFilters)[number]>('همه')
  const [inviteOpen, setInviteOpen] = useState(false)

  const { value: query, setValue: setQuery, commit: commitQuery } = useSearchQuery()
  const normalizedQuery = query.trim().toLocaleLowerCase('fa-IR')

  const filteredMembers = members.filter((member) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${member.name} ${member.role} ${member.department} ${member.email}`
        .toLocaleLowerCase('fa-IR')
        .includes(normalizedQuery)
    const matchesDepartment = department === 'همه' || member.department === department
    return matchesQuery && matchesDepartment
  })

  const onlineCount = members.filter((member) => member.presence === 'online').length
  const departmentCount = new Set(members.map((member) => member.department)).size
  const hasFilters = query.trim().length > 0 || department !== 'همه'

  const clearFilters = () => {
    setQuery('')
    setDepartment('همه')
    setSearchParams(new URLSearchParams(), { replace: true })
  }

  const allMemberCards = members.map((member) => ({
    id: member.id,
    name: member.name,
    accent: member.accent,
  }))

  return (
    <div className="space-y-5 sm:space-y-6">
      <PageHeader
        eyebrow="آدم‌های رها"
        title="تیم"
        description="همکاران، نقش‌ها و ظرفیت کاری تیم را بشناسید و مسیر همکاری را شفاف نگه دارید."
        actions={
          <Button
            onClick={() => setInviteOpen(true)}
            leadingIcon={<UserPlus size={16} aria-hidden="true" />}
          >
            افزودن همکار
          </Button>
        }
      />

      <section className="surface-card flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-4">
          <div className="ps-1">
            <AvatarGroup people={allMemberCards} max={4} size="md" />
          </div>
          <div>
            <p className="text-[12px] font-semibold text-ink">
              تیم {faNum(members.length)} نفره رها
            </p>
            <p className="mt-1 text-[10px] leading-6 text-muted">
              با هم می‌سازیم، یاد می‌گیریم و بهتر می‌شویم.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 border-line sm:border-s sm:ps-6">
          <div>
            <p className="flex items-baseline gap-1 text-lg font-bold text-ink">
              {faNum(onlineCount)}
              <span className="relative mb-1 inline-flex size-1.5 rounded-full bg-emerald-500" />
            </p>
            <p className="mt-0.5 text-[9px] text-muted">همین حالا آنلاین</p>
          </div>
          <span className="h-8 w-px bg-line" aria-hidden="true" />
          <div>
            <p className="text-lg font-bold text-ink">{faNum(departmentCount)}</p>
            <p className="mt-0.5 text-[9px] text-muted">دپارتمان فعال</p>
          </div>
        </div>
      </section>

      <section className="surface-card p-3" aria-label="ابزارهای جستجوی تیم">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="w-full lg:max-w-xs">
            <Input
              type="search"
              aria-label="جستجوی همکار"
              placeholder="جستجو در تیم…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onBlur={commitQuery}
              leadingIcon={<Search size={15} aria-hidden="true" />}
            />
          </div>

          <div
            className="scrollbar-none flex flex-1 items-center gap-1.5 overflow-x-auto"
            role="group"
            aria-label="فیلتر دپارتمان"
          >
            {departmentFilters.map((item) => {
              const isActive = department === item
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setDepartment(item)}
                  className={cn(
                    'inline-flex h-9 shrink-0 items-center rounded-xl px-3 text-[10px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25',
                    isActive
                      ? 'bg-ink text-white shadow-sm'
                      : 'text-muted hover:bg-canvas hover:text-ink',
                  )}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[10px] text-muted">
          <span className="font-semibold text-ink">{faNum(filteredMembers.length)}</span>{' '}
          همکار {hasFilters ? 'با فیلترهای فعلی' : 'در این فضا'} پیدا شد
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

      {filteredMembers.length === 0 ? (
        <div className="surface-card">
          <EmptyState
            icon={SearchX}
            title="همکاری پیدا نشد"
            description="با نام، نقش یا دپارتمان دیگری جستجو کنید. فیلترها را پاک کنید تا همه اعضای تیم را ببینید."
            action={
              <Button variant="secondary" onClick={clearFilters}>
                پاک کردن فیلترها
              </Button>
            }
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filteredMembers.map((member) => {
            const memberTasks = tasks.filter((task) => task.assigneeId === member.id)
            const doneCount = memberTasks.filter((task) => task.status === 'done').length
            const openCount = memberTasks.length - doneCount
            const completionRate =
              memberTasks.length > 0
                ? Math.round((doneCount / memberTasks.length) * 100)
                : 0
            const accent = ACCENT_STYLES[member.accent]
            const presence = PRESENCE_META[member.presence]

            return (
              <article
                key={member.id}
                className="surface-card surface-card-hover group overflow-hidden p-5"
              >
                <div className="flex items-start gap-3.5">
                  <Avatar
                    name={member.name}
                    accent={member.accent}
                    size="lg"
                    presence={member.presence}
                  />
                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="truncate text-[13px] font-semibold text-ink">
                          {member.name}
                        </h2>
                        <p className="mt-1 truncate text-[10px] text-muted">{member.role}</p>
                      </div>
                      <span className="flex shrink-0 items-center gap-1.5 text-[8px] text-muted">
                        <span
                          className={cn('size-1.5 rounded-full', presence.dotClass)}
                          aria-hidden="true"
                        />
                        {presence.label}
                      </span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <Badge tone="neutral">{member.department}</Badge>
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex max-w-full items-center gap-1 rounded-md px-1.5 py-1 text-[8px] text-muted-soft transition-colors hover:bg-canvas hover:text-brand"
                        aria-label={`ارسال ایمیل به ${member.name}`}
                      >
                        <Mail size={10} aria-hidden="true" />
                        <span dir="ltr" className="truncate">
                          {member.email}
                        </span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-line/75 bg-canvas/45 px-3 py-2.5">
                    <span className="flex items-center gap-1 text-[8px] text-muted">
                      <ListChecks size={11} aria-hidden="true" />
                      وظایف باز
                    </span>
                    <p className="mt-1.5 text-[15px] font-bold leading-none text-ink">
                      {faNum(openCount)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-line/75 bg-canvas/45 px-3 py-2.5">
                    <span className="flex items-center gap-1 text-[8px] text-muted">
                      <CheckCircle2 size={11} aria-hidden="true" />
                      تکمیل‌شده
                    </span>
                    <p className="mt-1.5 text-[15px] font-bold leading-none text-ink">
                      {faNum(doneCount)}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-[8px] text-muted">نرخ تکمیل وظایف</span>
                    <span className="text-[8px] font-semibold tabular-nums text-ink-soft">
                      {faNum(completionRate)}٪
                    </span>
                  </div>
                  <Progress
                    value={completionRate}
                    className="h-1.5"
                    barClassName={cn(accent.swatch, 'bg-none')}
                    label={`نرخ تکمیل وظایف ${member.name}`}
                  />
                </div>

                <LinkButton
                  to={`/tasks?assignee=${member.id}`}
                  variant="secondary"
                  size="sm"
                  fullWidth
                  className="mt-4"
                  leadingIcon={<ListChecks size={14} aria-hidden="true" />}
                >
                  مشاهده وظایف
                </LinkButton>
              </article>
            )
          })}
        </div>
      )}

      <div className="flex items-center gap-2 rounded-xl border border-line/70 bg-surface/60 px-4 py-3 text-[9px] text-muted-soft">
        <UsersRound size={14} className="text-muted" aria-hidden="true" />
        برای اضافه‌کردن همکار جدید، از دکمه «افزودن همکار» استفاده کنید. اطلاعات اعضا
        به‌صورت محلی ذخیره می‌شود.
      </div>

      {inviteOpen && <InviteMemberModal onClose={() => setInviteOpen(false)} />}
    </div>
  )
}
