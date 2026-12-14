import { createContext } from 'react'
import type {
  Member,
  MemberDraft,
  Project,
  ProjectDraft,
  Task,
  TaskDraft,
  UserProfile,
  WorkspaceSettings,
} from '@/types'

export interface WorkspaceContextValue {
  projects: Project[]
  tasks: Task[]
  members: Member[]
  profile: UserProfile
  settings: WorkspaceSettings
  addProject: (draft: ProjectDraft) => Project
  updateProject: (projectId: string, draft: ProjectDraft) => void
  addTask: (draft: TaskDraft) => Task
  toggleTask: (taskId: string) => void
  addMember: (draft: MemberDraft) => Member
  updateProfile: (profile: UserProfile) => void
  updateSettings: (settings: Partial<WorkspaceSettings>) => void
  resetWorkspace: () => void
}

export const WorkspaceContext = createContext<WorkspaceContextValue | null>(null)
