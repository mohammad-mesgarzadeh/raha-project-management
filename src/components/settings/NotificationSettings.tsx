import { BellRing, CheckCheck, Info } from 'lucide-react'
import { Toggle } from '@/components/ui/Field'
import { useWorkspace } from '@/hooks/useWorkspace'

export function NotificationSettings() {
  const { settings, updateSettings } = useWorkspace()

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-2xl border border-line/85 bg-canvas/35 p-4">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
          <BellRing size={16} aria-hidden="true" />
        </span>
        <div>
          <p className="text-[11px] font-medium text-ink">ترجیحات اطلاع‌رسانی</p>
          <p className="mt-1 text-[10px] leading-6 text-muted">
            انتخاب کنید چه نوع پیام‌هایی برای شما مفید است. تغییرات بلافاصله ذخیره
            می‌شوند.
          </p>
        </div>
      </div>

      <div className="divide-y divide-line/75 rounded-2xl border border-line/85">
        <div className="p-4">
          <Toggle
            checked={settings.emailNotifications}
            onChange={(checked) => updateSettings({ emailNotifications: checked })}
            label="اعلان‌های ایمیلی"
            description="دریافت خلاصه فعالیت‌های مهم فضای کاری از طریق ایمیل."
          />
        </div>
        <div className="p-4">
          <Toggle
            checked={settings.taskReminders}
            onChange={(checked) => updateSettings({ taskReminders: checked })}
            label="یادآوری وظایف"
            description="یادآوری وظایفی که نزدیک به موعد تحویل هستند."
          />
        </div>
        <div className="p-4">
          <Toggle
            checked={settings.weeklyDigest}
            onChange={(checked) => updateSettings({ weeklyDigest: checked })}
            label="خلاصه هفتگی تیم"
            description="یک نمای کلی از پیشرفت پروژه‌ها و کارهای انجام‌شده در هفته."
          />
        </div>
      </div>

      <div className="flex items-center gap-2 text-[9px] text-muted-soft">
        <CheckCheck size={13} className="text-brand" aria-hidden="true" />
        همه تنظیمات به‌صورت خودکار ذخیره شده‌اند.
      </div>

      <div className="flex gap-2.5 rounded-xl border border-[#dce7f0] bg-[#f6fafd] p-3.5">
        <Info size={14} className="mt-0.5 shrink-0 text-[#4d7c97]" aria-hidden="true" />
        <p className="text-[9px] leading-6 text-[#5f7c8e]">
          این یک نمونه‌ی نمایشی است و پیام یا ایمیلی ارسال نمی‌شود. ترجیحات شما فقط
          در حافظه‌ی محلی همین مرورگر نگهداری می‌شود.
        </p>
      </div>
    </div>
  )
}
