import { Plus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Input, Select, Textarea } from '@/components/ui/Field'
import { Modal } from '@/components/ui/Modal'
import { useToast } from '@/hooks/useToast'
import { useWorkspace } from '@/hooks/useWorkspace'
import type { TaskDraft, TaskPriority, TaskStatus } from '@/types'
import {
  PRIORITY_META,
  TASK_STATUS_META,
  TASK_STATUS_ORDER,
} from '@/utils/constants'
import { addDays, faNum, formatDate, todayISO } from '@/utils/date'
import {
  isValidDate,
  minLength,
  type FormErrors,
} from '@/utils/validation'

interface TaskFormModalProps {
  onClose: () => void
  projectIdPreset?: string
}

type TaskField = 'title' | 'projectId' | 'assigneeId' | 'dueDate'

export function TaskFormModal({ onClose, projectIdPreset }: TaskFormModalProps) {
  const { projects, members, addTask } = useWorkspace()
  const { showToast } = useToast()
  const initialProjectId =
    projectIdPreset && projects.some((project) => project.id === projectIdPreset)
      ? projectIdPreset
      : (projects[0]?.id ?? '')

  const [values, setValues] = useState<TaskDraft>({
    title: '',
    description: '',
    projectId: initialProjectId,
    assigneeId: members[0]?.id ?? '',
    status: 'todo',
    priority: 'medium',
    dueDate: addDays(todayISO(), 3),
  })
  const [errors, setErrors] = useState<FormErrors<TaskField>>({})

  const clearError = (field: TaskField) => {
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: FormErrors<TaskField> = {}

    if (!minLength(values.title, 3)) {
      nextErrors.title = 'عنوان وظیفه باید حداقل ۳ نویسه باشد.'
    }
    if (!values.projectId) {
      nextErrors.projectId = 'پروژه مرتبط را انتخاب کنید.'
    }
    if (!values.assigneeId) {
      nextErrors.assigneeId = 'مسئول انجام وظیفه را انتخاب کنید.'
    }
    if (!isValidDate(values.dueDate)) {
      nextErrors.dueDate = 'تاریخ سررسید را انتخاب کنید.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    addTask(values)
    showToast('وظیفه جدید به برد تیم اضافه شد.')
    onClose()
  }

  return (
    <Modal
      open
      onClose={onClose}
      title="افزودن وظیفه"
      description="کار بعدی تیم را مشخص کنید تا هیچ‌چیز از قلم نیفتد."
    >
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <Input
          data-autofocus
          label="عنوان وظیفه"
          placeholder="مثلاً آماده‌سازی نسخه اول طرح"
          value={values.title}
          onChange={(event) => {
            setValues((current) => ({ ...current, title: event.target.value }))
            clearError('title')
          }}
          error={errors.title}
          maxLength={100}
        />

        <Textarea
          label="توضیحات"
          placeholder="جزئیات، لینک‌ها یا معیار تکمیل کار…"
          value={values.description}
          onChange={(event) =>
            setValues((current) => ({ ...current, description: event.target.value }))
          }
          hint={`${faNum(values.description.length)} از ${faNum(300)} نویسه`}
          maxLength={300}
          rows={3}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="پروژه"
            value={values.projectId}
            onChange={(event) => {
              setValues((current) => ({ ...current, projectId: event.target.value }))
              clearError('projectId')
            }}
            error={errors.projectId}
          >
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.title}
              </option>
            ))}
          </Select>

          <Select
            label="مسئول انجام"
            value={values.assigneeId}
            onChange={(event) => {
              setValues((current) => ({ ...current, assigneeId: event.target.value }))
              clearError('assigneeId')
            }}
            error={errors.assigneeId}
          >
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </Select>

          <Select
            label="وضعیت"
            value={values.status}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                status: event.target.value as TaskStatus,
              }))
            }
          >
            {TASK_STATUS_ORDER.map((status) => (
              <option key={status} value={status}>
                {TASK_STATUS_META[status].label}
              </option>
            ))}
          </Select>

          <Select
            label="اولویت"
            value={values.priority}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                priority: event.target.value as TaskPriority,
              }))
            }
          >
            {(Object.keys(PRIORITY_META) as TaskPriority[]).map((priority) => (
              <option key={priority} value={priority}>
                {PRIORITY_META[priority].label}
              </option>
            ))}
          </Select>

          <Input
            type="date"
            label="تاریخ سررسید"
            value={values.dueDate}
            onChange={(event) => {
              setValues((current) => ({ ...current, dueDate: event.target.value }))
              clearError('dueDate')
            }}
            error={errors.dueDate}
            hint={isValidDate(values.dueDate) ? formatDate(values.dueDate, 'long') : undefined}
            containerClassName="sm:col-span-2"
          />
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-line/80 pt-4 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose}>
            انصراف
          </Button>
          <Button type="submit" leadingIcon={<Plus size={16} aria-hidden="true" />}>
            افزودن وظیفه
          </Button>
        </div>
      </form>
    </Modal>
  )
}
