import { UserPlus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Input, Select } from '@/components/ui/Field'
import { Modal } from '@/components/ui/Modal'
import { useToast } from '@/hooks/useToast'
import { useWorkspace } from '@/hooks/useWorkspace'
import type { MemberDraft } from '@/types'
import { DEPARTMENT_OPTIONS } from '@/utils/constants'
import {
  isValidEmail,
  minLength,
  type FormErrors,
} from '@/utils/validation'

interface InviteMemberModalProps {
  onClose: () => void
}

type MemberField = 'name' | 'email' | 'role' | 'department'

export function InviteMemberModal({ onClose }: InviteMemberModalProps) {
  const { members, addMember } = useWorkspace()
  const { showToast } = useToast()
  const [values, setValues] = useState<MemberDraft>({
    name: '',
    email: '',
    role: '',
    department: 'محصول',
  })
  const [errors, setErrors] = useState<FormErrors<MemberField>>({})

  const clearError = (field: MemberField) => {
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: FormErrors<MemberField> = {}

    if (!minLength(values.name, 3)) {
      nextErrors.name = 'نام همکار باید حداقل ۳ نویسه باشد.'
    }
    if (!isValidEmail(values.email)) {
      nextErrors.email = 'یک ایمیل معتبر وارد کنید.'
    } else if (
      members.some(
        (member) => member.email.toLowerCase() === values.email.trim().toLowerCase(),
      )
    ) {
      nextErrors.email = 'این ایمیل قبلاً در تیم ثبت شده است.'
    }
    if (!minLength(values.role, 3)) {
      nextErrors.role = 'عنوان نقش را وارد کنید.'
    }
    if (!values.department) {
      nextErrors.department = 'دپارتمان را انتخاب کنید.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    addMember({ ...values, email: values.email.trim() })
    showToast('همکار جدید به تیم اضافه شد.')
    onClose()
  }

  return (
    <Modal
      open
      onClose={onClose}
      title="افزودن همکار"
      description="عضوی تازه به فضای کاری اضافه کنید. در این نسخه، اطلاعات به‌صورت محلی در مرورگر ذخیره می‌شود."
    >
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <Input
          data-autofocus
          label="نام و نام خانوادگی"
          placeholder="مثلاً آرمان حسینی"
          value={values.name}
          onChange={(event) => {
            setValues((current) => ({ ...current, name: event.target.value }))
            clearError('name')
          }}
          error={errors.name}
          maxLength={60}
        />

        <Input
          type="email"
          label="ایمیل"
          placeholder="name@raha.studio"
          dir="ltr"
          className="text-left"
          value={values.email}
          onChange={(event) => {
            setValues((current) => ({ ...current, email: event.target.value }))
            clearError('email')
          }}
          error={errors.email}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="نقش در تیم"
            placeholder="مثلاً توسعه‌دهنده محصول"
            value={values.role}
            onChange={(event) => {
              setValues((current) => ({ ...current, role: event.target.value }))
              clearError('role')
            }}
            error={errors.role}
            maxLength={60}
          />

          <Select
            label="دپارتمان"
            value={values.department}
            onChange={(event) => {
              setValues((current) => ({ ...current, department: event.target.value }))
              clearError('department')
            }}
            error={errors.department}
          >
            {DEPARTMENT_OPTIONS.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-line/80 pt-4 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose}>
            انصراف
          </Button>
          <Button type="submit" leadingIcon={<UserPlus size={16} aria-hidden="true" />}>
            افزودن به تیم
          </Button>
        </div>
      </form>
    </Modal>
  )
}
