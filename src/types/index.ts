export type ProjectStatus = 'active' | 'planning' | 'completed' | 'on-hold'

export type ProjectAccent = 'sage' | 'amber' | 'sky' | 'rose' | 'violet' | 'clay'

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done'

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent'

export type MemberPresence = 'online' | 'away' | 'offline'

export type BadgeTone = 'success' | 'warning' | 'info' | 'neutral' | 'danger' | 'violet'

export type ToastKind = 'success' | 'error' | 'info'

export interface Member {
  id: string
  name: string
  role: string
  email: string
  department: string
  presence: MemberPresence
  accent: ProjectAccent
  joinedAt: string
}

export interface Project {
  id: string
  title: string
  description: string
  status: ProjectStatus
  accent: ProjectAccent
  progress: number
  dueDate: string
  createdAt: string
  memberIds: string[]
}

export interface Task {
  id: string
  title: string
  description: string
  projectId: string
  assigneeId: string
  status: TaskStatus
  priority: TaskPriority
  dueDate: string
  createdAt: string
  completedAt?: string
}

export interface UserProfile {
  name: string
  role: string
  email: string
  timezone: string
  avatarAccent: ProjectAccent
  bio: string
}

export interface WorkspaceSettings {
  emailNotifications: boolean
  taskReminders: boolean
  weeklyDigest: boolean
  reducedMotion: boolean
}

export interface ProjectDraft {
  title: string
  description: string
  status: ProjectStatus
  accent: ProjectAccent
  dueDate: string
  memberIds: string[]
}

export interface TaskDraft {
  title: string
  description: string
  projectId: string
  assigneeId: string
  status: TaskStatus
  priority: TaskPriority
  dueDate: string
}

export interface MemberDraft {
  name: string
  email: string
  role: string
  department: string
}

export interface NotificationItem {
  id: string
  title: string
  description: string
  time: string
  read: boolean
  href: string
  tone: 'project' | 'task' | 'meeting'
}

export interface ProductivityPoint {
  label: string
  value: number
  secondaryValue: number
}

export interface ToastMessage {
  id: string
  message: string
  kind: ToastKind
}
