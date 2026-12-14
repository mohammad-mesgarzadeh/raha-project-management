import { Check, Plus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Input, Select, Textarea } from '@/components/ui/Field'
import { Modal } from '@/components/ui/Modal'
import { useToast } from '@/hooks/useToast'
import { useWorkspace } from '@/hooks/useWorkspace'
import type { Project, ProjectAccent, ProjectDraft, ProjectStatus } from '@/types'
import { cn } from '@/utils/cn'
import {
  ACCENT_KEYS,
  ACCENT_STYLES,
  PROJECT_STATUS_ORDER,
  PROJECT_STATUS_META,
} from '@/utils/constants'
import { addDays, faNum, formatDate, todayISO } from '@/utils/date'
import {
  isValidDate,
  minLength,
  type FormErrors,
} from '@/utils/validation'

interface ProjectFormModalProps {
  onClose: () => void
  project?: Project
}

type ProjectField = 'title' | 'dueDate' | 'memberIds'

export function ProjectFormModal({ onClose, project }: ProjectFormModalProps) {
  const { addProject, updateProject, members } = useWorkspace()
  const { showToast } = useToast()
  const isEditing = Boolean(project)

  const [values, setValues] = useState<ProjectDraft>({
    title: project?.title ?? '',
    description: project?.description ?? '',
    status: project?.status ?? 'active',
    accent: project?.accent ?? 'sage',
    dueDate: project?.dueDate ?? addDays(todayISO(), 14),
    memberIds: project?.memberIds ?? members.slice(0, 2).map((member) => member.id),
  })
  const [errors, setErrors] = useState<FormErrors<ProjectField>>({})

  const clearError = (field: ProjectField) => {
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const toggleMember = (memberId: string) => {
    clearError('memberIds')
    setValues((current) => ({
      ...current,
      memberIds: current.memberIds.includes(memberId)
        ? current.memberIds.filter((id) => id !== memberId)
        : [...current.memberIds, memberId],
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: FormErrors<ProjectField> = {}

    if (!minLength(values.title, 3)) {
      nextErrors.title = 'عنوان پروژه باید حداقل ۳ نویسه باشد.'
    }

    if (!isValidDate(values.dueDate)) {
      nextErrors.dueDate = 'تاریخ تحویل را انتخاب کنید.'
    }

    if (values.memberIds.length === 0) {
      nextErrors.memberIds = 'حداقل یک عضو برای پروژه انتخاب کنید.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    if (project) {
      updateProject(project.id, values)
      showToast('تغییرات پروژه با موفقیت ذخیره شد.')
    } else {
      addProject(values)
      showToast('پروژه جدید ساخته شد و به فهرست اضافه شد.')
    }

    onClose()
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={isEditing ? 'ویرایش پروژه' : 'پروژه جدید'}
      description={
        isEditing
          ? 'جزئیات پروژه را به‌روزرسانی کنید.'
          : 'یک فضای تازه برای همکاری و پیگیری اهداف تیم بسازید.'
      }
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <Input
          data-autofocus
          label="عنوان پروژه"
          placeholder="مثلاً بازطراحی وب‌سایت"
          value={values.title}
          onChange={(event) => {
            setValues((current) => ({ ...current, title: event.target.value }))
            clearError('title')
          }}
          error={errors.title}
          maxLength={80}
        />

        <Textarea
          label="توضیح کوتاه"
          placeholder="هدف پروژه و نتیجه‌ای که می‌خواهید بسازید را بنویسید…"
          value={values.description}
          onChange={(event) =>
            setValues((current) => ({ ...current, description: event.target.value }))
          }
          hint={`${faNum(values.description.length)} از ${faNum(200)} نویسه`}
          maxLength={200}
          rows={3}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="وضعیت پروژه"
            value={values.status}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                status: event.target.value as ProjectStatus,
              }))
            }
          >
            {PROJECT_STATUS_ORDER.map((status) => (
              <option key={status} value={status}>
                {PROJECT_STATUS_META[status].label}
              </option>
            ))}
          </Select>

          <Input
            type="date"
            label="تاریخ تحویل"
            value={values.dueDate}
            min={isEditing ? undefined : todayISO()}
            onChange={(event) => {
              setValues((current) => ({ ...current, dueDate: event.target.value }))
              clearError('dueDate')
            }}
            error={errors.dueDate}
            hint={isValidDate(values.dueDate) ? formatDate(values.dueDate, 'long') : undefined}
          />
        </div>

        <fieldset>
          <legend className="mb-2 text-[13px] font-medium text-ink-soft">رنگ پروژه</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {ACCENT_KEYS.map((accent: ProjectAccent) => {
              const style = ACCENT_STYLES[accent]
              const isSelected = values.accent === accent
              return (
                <button
                  key={accent}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setValues((current) => ({ ...current, accent }))}
                  className={cn(
                    'flex items-center gap-2 rounded-xl border p-2.5 text-[10px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25',
                    isSelected
                      ? 'border-brand/30 bg-brand-soft/60 text-ink'
                      : 'border-line bg-surface text-muted hover:border-line-strong',
                  )}
                >
                  <span className={cn('size-3 rounded-full', style.swatch)} aria-hidden="true" />
                  <span className="flex-1 text-start">{style.label}</span>
                  {isSelected && <Check size={12} className="text-brand" aria-hidden="true" />}
                </button>
              )
            })}
          </div>
        </fieldset>

        <fieldset>
          <div className="mb-2 flex items-center justify-between gap-3">
            <legend className="text-[13px] font-medium text-ink-soft">
              اعضای پروژه <span className="text-danger">*</span>
            </legend>
            <span className="text-[10px] text-muted-soft">
              {faNum(values.memberIds.length)} نفر انتخاب شده
            </span>
          </div>
          <div className="grid max-h-44 grid-cols-1 gap-2 overflow-y-auto pe-0.5 sm:grid-cols-2">
            {members.map((member) => {
              const isSelected = values.memberIds.includes(member.id)
              return (
                <button
                  key={member.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => toggleMember(member.id)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-xl border p-2.5 text-start transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25',
                    isSelected
                      ? 'border-brand/25 bg-brand-soft/50'
                      : 'border-line bg-surface hover:border-line-strong',
                  )}
                >
                  <Avatar name={member.name} accent={member.accent} size="sm" decorative />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] font-medium text-ink">
                      {member.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[9px] text-muted">
                      {member.role}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors',
                      isSelected
                        ? 'border-brand bg-brand text-white'
                        : 'border-line-strong bg-surface',
                    )}
                    aria-hidden="true"
                  >
                    {isSelected && <Check size={10} strokeWidth={3} />}
                  </span>
                </button>
              )
            })}
          </div>
          {errors.memberIds && <p className="mt-2 text-[11px] text-danger">{errors.memberIds}</p>}
        </fieldset>

        <div className="flex flex-col-reverse gap-2 border-t border-line/80 pt-4 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose}>
            انصراف
          </Button>
          <Button
            type="submit"
            leadingIcon={isEditing ? undefined : <Plus size={16} aria-hidden="true" />}
          >
            {isEditing ? 'ذخیره تغییرات' : 'ساخت پروژه'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
