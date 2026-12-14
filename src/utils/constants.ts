import type {
  BadgeTone,
  MemberPresence,
  ProductivityPoint,
  ProjectAccent,
  ProjectStatus,
  TaskPriority,
  TaskStatus,
} from '@/types'

interface StatusMeta {
  label: string
  tone: BadgeTone
}

export const PROJECT_STATUS_META: Record<ProjectStatus, StatusMeta> = {
  active: { label: 'در جریان', tone: 'success' },
  planning: { label: 'برنامه‌ریزی', tone: 'info' },
  completed: { label: 'تکمیل‌شده', tone: 'neutral' },
  'on-hold': { label: 'متوقف', tone: 'warning' },
}

export const TASK_STATUS_META: Record<TaskStatus, StatusMeta> = {
  todo: { label: 'برای انجام', tone: 'neutral' },
  'in-progress': { label: 'در حال انجام', tone: 'info' },
  review: { label: 'در بازبینی', tone: 'violet' },
  done: { label: 'تکمیل‌شده', tone: 'success' },
}

export const PRIORITY_META: Record<TaskPriority, StatusMeta> = {
  low: { label: 'کم', tone: 'neutral' },
  medium: { label: 'متوسط', tone: 'info' },
  high: { label: 'زیاد', tone: 'warning' },
  urgent: { label: 'فوری', tone: 'danger' },
}

export const PRESENCE_META: Record<
  MemberPresence,
  { label: string; dotClass: string }
> = {
  online: { label: 'آنلاین', dotClass: 'bg-emerald-500' },
  away: { label: 'دور از دسترس', dotClass: 'bg-amber-400' },
  offline: { label: 'آفلاین', dotClass: 'bg-stone-300' },
}

export const TASK_STATUS_ORDER: TaskStatus[] = [
  'todo',
  'in-progress',
  'review',
  'done',
]

export const PROJECT_STATUS_ORDER: ProjectStatus[] = [
  'active',
  'planning',
  'completed',
  'on-hold',
]

interface AccentStyle {
  label: string
  soft: string
  solid: string
  text: string
  border: string
  swatch: string
}

export const ACCENT_STYLES: Record<ProjectAccent, AccentStyle> = {
  sage: {
    label: 'سبز مریم',
    soft: 'bg-[#e7f2eb]',
    solid: 'bg-[#dfeee6]',
    text: 'text-[#21634f]',
    border: 'border-[#cfe3d8]',
    swatch: 'bg-[#4f8d75]',
  },
  amber: {
    label: 'کهربایی',
    soft: 'bg-[#fbf1df]',
    solid: 'bg-[#f7ead3]',
    text: 'text-[#8c5f22]',
    border: 'border-[#efdfc4]',
    swatch: 'bg-[#c58a3b]',
  },
  sky: {
    label: 'آبی آسمان',
    soft: 'bg-[#e9f1f7]',
    solid: 'bg-[#deebf4]',
    text: 'text-[#2f6684]',
    border: 'border-[#d2e3ef]',
    swatch: 'bg-[#4d87a6]',
  },
  rose: {
    label: 'گل محمدی',
    soft: 'bg-[#f8eae6]',
    solid: 'bg-[#f5e1dc]',
    text: 'text-[#9b5649]',
    border: 'border-[#efd5ce]',
    swatch: 'bg-[#bd7161]',
  },
  violet: {
    label: 'بنفش',
    soft: 'bg-[#efecf7]',
    solid: 'bg-[#e8e3f3]',
    text: 'text-[#62538b]',
    border: 'border-[#ded7ee]',
    swatch: 'bg-[#7e6bab]',
  },
  clay: {
    label: 'خاکی',
    soft: 'bg-[#f2ece5]',
    solid: 'bg-[#ece3d9]',
    text: 'text-[#785d45]',
    border: 'border-[#e4d8ca]',
    swatch: 'bg-[#9c7b5f]',
  },
}

export const ACCENT_KEYS: ProjectAccent[] = [
  'sage',
  'amber',
  'sky',
  'rose',
  'violet',
  'clay',
]

export const DEPARTMENT_OPTIONS = [
  'محصول',
  'طراحی',
  'مهندسی',
  'بازاریابی',
  'عملیات',
] as const

export const TIMEZONE_OPTIONS = [
  { value: 'Asia/Tehran', label: 'تهران (GMT+3:30)' },
  { value: 'Asia/Dubai', label: 'دبی (GMT+4)' },
  { value: 'Europe/London', label: 'لندن (GMT+0)' },
  { value: 'America/New_York', label: 'نیویورک (GMT-5)' },
] as const

export type ChartRange = 'week' | 'last-week'

export const PRODUCTIVITY_DATA: Record<ChartRange, ProductivityPoint[]> = {
  week: [
    { label: 'شنبه', value: 5, secondaryValue: 3 },
    { label: 'یک‌شنبه', value: 7, secondaryValue: 4 },
    { label: 'دوشنبه', value: 6, secondaryValue: 3 },
    { label: 'سه‌شنبه', value: 9, secondaryValue: 5 },
    { label: 'چهارشنبه', value: 8, secondaryValue: 4 },
    { label: 'پنج‌شنبه', value: 11, secondaryValue: 6 },
    { label: 'جمعه', value: 9, secondaryValue: 5 },
  ],
  'last-week': [
    { label: 'شنبه', value: 4, secondaryValue: 2 },
    { label: 'یک‌شنبه', value: 6, secondaryValue: 3 },
    { label: 'دوشنبه', value: 5, secondaryValue: 4 },
    { label: 'سه‌شنبه', value: 7, secondaryValue: 4 },
    { label: 'چهارشنبه', value: 6, secondaryValue: 3 },
    { label: 'پنج‌شنبه', value: 8, secondaryValue: 5 },
    { label: 'جمعه', value: 7, secondaryValue: 4 },
  ],
}

export const REPORT_RANGES = [
  { value: '7d', label: '۷ روز' },
  { value: '30d', label: '۳۰ روز' },
  { value: '90d', label: '۹۰ روز' },
] as const

export type ReportRange = (typeof REPORT_RANGES)[number]['value']

export const REPORT_DATA: Record<
  ReportRange,
  {
    points: ProductivityPoint[]
    activeMembers: number
    completedTasks: number
    completionRate: number
    focusHours: number
    previousCompleted: number
  }
> = {
  '7d': {
    points: PRODUCTIVITY_DATA.week.map((point) => ({
      ...point,
      value: point.value + 3,
    })),
    activeMembers: 6,
    completedTasks: 38,
    completionRate: 74,
    focusHours: 126,
    previousCompleted: 31,
  },
  '30d': {
    points: [
      { label: 'هفته ۱', value: 32, secondaryValue: 24 },
      { label: 'هفته ۲', value: 45, secondaryValue: 31 },
      { label: 'هفته ۳', value: 39, secondaryValue: 28 },
      { label: 'هفته ۴', value: 52, secondaryValue: 36 },
    ],
    activeMembers: 6,
    completedTasks: 168,
    completionRate: 81,
    focusHours: 482,
    previousCompleted: 149,
  },
  '90d': {
    points: [
      { label: 'مهر', value: 112, secondaryValue: 85 },
      { label: 'آبان', value: 145, secondaryValue: 108 },
      { label: 'آذر', value: 168, secondaryValue: 124 },
    ],
    activeMembers: 6,
    completedTasks: 425,
    completionRate: 78,
    focusHours: 1_248,
    previousCompleted: 377,
  },
}
