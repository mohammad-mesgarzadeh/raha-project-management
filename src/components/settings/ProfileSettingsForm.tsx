import { Check, RotateCcw, Save } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Input, Select, Textarea, Toggle } from '@/components/ui/Field'
import { useToast } from '@/hooks/useToast'
import { useWorkspace } from '@/hooks/useWorkspace'
import type { ProjectAccent, UserProfile } from '@/types'
import { cn } from '@/utils/cn'
import {
  ACCENT_KEYS,
  ACCENT_STYLES,
  TIMEZONE_OPTIONS,
} from '@/utils/constants'
import { faNum } from '@/utils/date'
import {
  isValidEmail,
  minLength,
  type FormErrors,
} from '@/utils/validation'

type ProfileField = 'name' | 'email' | 'role' | 'bio'

export function ProfileSettingsForm() {
  const { profile, settings, updateProfile, updateSettings } = useWorkspace()
  const { showToast } = useToast()
  const [values, setValues] = useState<UserProfile>(profile)
  const [reducedMotion, setReducedMotion] = useState(settings.reducedMotion)
  const [errors, setErrors] = useState<FormErrors<ProfileField>>({})

  const clearError = (field: ProfileField) => {
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: FormErrors<ProfileField> = {}

    if (!minLength(values.name, 3)) {
      nextErrors.name = 'نام باید حداقل ۳ نویسه باشد.'
    }
    if (!isValidEmail(values.email)) {
      nextErrors.email = 'یک ایمیل معتبر وارد کنید.'
    }
    if (!minLength(values.role, 3)) {
      nextErrors.role = 'عنوان نقش را وارد کنید.'
    }
    if (values.bio.length > 200) {
      nextErrors.bio = 'توضیح کوتاه نباید بیش از ۲۰۰ نویسه باشد.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    updateProfile(values)
    updateSettings({ reducedMotion })
    showToast('پروفایل با موفقیت به‌روزرسانی شد.')
  }

  const resetForm = () => {
    setValues(profile)
    setReducedMotion(settings.reducedMotion)
    setErrors({})
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="flex flex-col gap-4 rounded-2xl border border-line/85 bg-canvas/35 p-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <Avatar
            name={values.name || profile.name}
            accent={values.avatarAccent}
            size="xl"
            presence="online"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink">{values.name || 'نام شما'}</p>
            <p className="mt-1 text-[10px] text-muted">{values.role || 'نقش شما'}</p>
            <p className="mt-1.5 truncate text-end text-[9px] text-muted-soft" dir="ltr">
              {values.email}
            </p>
          </div>
        </div>
        <div className="shrink-0">
          <p className="mb-2 text-[9px] font-medium text-muted">رنگ آواتار</p>
          <div className="flex items-center gap-1.5">
            {ACCENT_KEYS.map((accent: ProjectAccent) => {
              const style = ACCENT_STYLES[accent]
              const isSelected = values.avatarAccent === accent
              return (
                <button
                  key={accent}
                  type="button"
                  aria-label={`رنگ ${style.label}`}
                  aria-pressed={isSelected}
                  title={style.label}
                  onClick={() =>
                    setValues((current) => ({ ...current, avatarAccent: accent }))
                  }
                  className={cn(
                    'flex size-7 items-center justify-center rounded-full border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30',
                    style.swatch,
                    isSelected ? 'border-ink/35 scale-110' : 'border-transparent',
                  )}
                >
                  {isSelected && <Check size={12} className="text-white" aria-hidden="true" />}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="نام و نام خانوادگی"
          value={values.name}
          onChange={(event) => {
            setValues((current) => ({ ...current, name: event.target.value }))
            clearError('name')
          }}
          error={errors.name}
          maxLength={60}
        />
        <Input
          label="نقش سازمانی"
          value={values.role}
          onChange={(event) => {
            setValues((current) => ({ ...current, role: event.target.value }))
            clearError('role')
          }}
          error={errors.role}
          maxLength={60}
        />
        <Input
          type="email"
          dir="ltr"
          className="text-left"
          label="ایمیل"
          value={values.email}
          onChange={(event) => {
            setValues((current) => ({ ...current, email: event.target.value }))
            clearError('email')
          }}
          error={errors.email}
        />
        <Select
          label="منطقه زمانی"
          value={values.timezone}
          onChange={(event) =>
            setValues((current) => ({ ...current, timezone: event.target.value }))
          }
        >
          {TIMEZONE_OPTIONS.map((timezone) => (
            <option key={timezone.value} value={timezone.value}>
              {timezone.label}
            </option>
          ))}
        </Select>
      </div>

      <Textarea
        label="درباره من"
        placeholder="یک جمله کوتاه درباره خودتان بنویسید…"
        value={values.bio}
        onChange={(event) => {
          setValues((current) => ({ ...current, bio: event.target.value }))
          clearError('bio')
        }}
        error={errors.bio}
        hint={`${faNum(values.bio.length)} از ${faNum(200)} نویسه`}
        maxLength={200}
        rows={3}
      />

      <div className="rounded-2xl border border-line/85 p-4">
        <Toggle
          checked={reducedMotion}
          onChange={setReducedMotion}
          label="کاهش حرکت‌های تصویری"
          description="انیمیشن‌های رابط کاربری را محدود می‌کند؛ مناسب افرادی که به حرکت حساس هستند."
        />
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-line/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[9px] leading-5 text-muted-soft">
          تغییرات فقط در همین مرورگر ذخیره می‌شود.
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            onClick={resetForm}
            leadingIcon={<RotateCcw size={14} aria-hidden="true" />}
          >
            بازنشانی
          </Button>
          <Button type="submit" leadingIcon={<Save size={15} aria-hidden="true" />}>
            ذخیره تغییرات
          </Button>
        </div>
      </div>
    </form>
  )
}
