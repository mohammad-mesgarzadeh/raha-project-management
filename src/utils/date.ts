const numberFormatter = new Intl.NumberFormat('fa-IR')
const shortDateFormatter = new Intl.DateTimeFormat('fa-IR', {
  day: 'numeric',
  month: 'short',
})
const longDateFormatter = new Intl.DateTimeFormat('fa-IR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})
const numericDateFormatter = new Intl.DateTimeFormat('fa-IR', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export type DateTone = 'neutral' | 'warning' | 'danger'

export function faNum(value: number): string {
  return numberFormatter.format(value)
}

export function toISODate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseDate(value: string): Date {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day, 12, 0, 0)
}

export function todayISO(): string {
  return toISODate(new Date())
}

export function addDays(dateValue: string, days: number): string {
  const date = parseDate(dateValue)
  date.setDate(date.getDate() + days)
  return toISODate(date)
}

export function formatDate(value: string, format: 'short' | 'long' | 'numeric' = 'short'): string {
  const date = parseDate(value)
  if (format === 'long') return longDateFormatter.format(date)
  if (format === 'numeric') return numericDateFormatter.format(date)
  return shortDateFormatter.format(date)
}

export function todayLabel(): string {
  return longDateFormatter.format(new Date())
}

export function diffInDays(value: string): number {
  const target = parseDate(value)
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  return Math.round((target.getTime() - today.getTime()) / 86_400_000)
}

export function formatDueDate(value: string): { label: string; tone: DateTone } {
  const difference = diffInDays(value)

  if (difference === 0) return { label: 'امروز', tone: 'warning' }
  if (difference === 1) return { label: 'فردا', tone: 'neutral' }
  if (difference > 1) return { label: `${faNum(difference)} روز دیگر`, tone: 'neutral' }
  if (difference === -1) return { label: 'دیروز', tone: 'danger' }
  return { label: `${faNum(Math.abs(difference))} روز پیش`, tone: 'danger' }
}

export function getGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'صبح بخیر'
  if (hour < 17) return 'ظهر بخیر'
  if (hour < 21) return 'عصر بخیر'
  return 'شب بخیر'
}

