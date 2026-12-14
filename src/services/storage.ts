const STORAGE_PREFIX = 'raha:v1:'

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value))
  } catch {
    // Storage may be unavailable in private browsing or when the quota is full.
    // The in-memory state still works for the current session.
  }
}

export const STORAGE_KEYS = {
  projects: 'projects',
  tasks: 'tasks',
  members: 'members',
  profile: 'profile',
  settings: 'settings',
} as const
