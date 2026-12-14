import { useCallback, useEffect, useMemo, type ReactNode } from 'react'
import { usePersistentState } from '@/hooks/usePersistentState'
import {
  seedMembers,
  seedProfile,
  seedProjects,
  seedSettings,
  seedTasks,
} from '@/services/seed'
import { STORAGE_KEYS } from '@/services/storage'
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
import { ACCENT_KEYS } from '@/utils/constants'
import { todayISO } from '@/utils/date'
import { createId } from '@/utils/id'
import { WorkspaceContext, type WorkspaceContextValue } from './workspace-context'

interface WorkspaceProviderProps {
  children: ReactNode
}

export function WorkspaceProvider({ children }: WorkspaceProviderProps) {
  const [projects, setProjects] = usePersistentState<Project[]>(
    STORAGE_KEYS.projects,
    seedProjects,
  )
  const [tasks, setTasks] = usePersistentState<Task[]>(STORAGE_KEYS.tasks, seedTasks)
  const [members, setMembers] = usePersistentState<Member[]>(
    STORAGE_KEYS.members,
    seedMembers,
  )
  const [profile, setProfile] = usePersistentState<UserProfile>(
    STORAGE_KEYS.profile,
    seedProfile,
  )
  const [settings, setSettings] = usePersistentState<WorkspaceSettings>(
    STORAGE_KEYS.settings,
    seedSettings,
  )

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = String(settings.reducedMotion)
  }, [settings.reducedMotion])

  const addProject = useCallback(
    (draft: ProjectDraft): Project => {
      const project: Project = {
        ...draft,
        id: createId('project'),
        progress: 0,
        createdAt: todayISO(),
      }
      setProjects((current) => [project, ...current])
      return project
    },
    [setProjects],
  )

  const updateProject = useCallback(
    (projectId: string, draft: ProjectDraft): void => {
      setProjects((current) =>
        current.map((project) =>
          project.id === projectId ? { ...project, ...draft } : project,
        ),
      )
    },
    [setProjects],
  )

  const addTask = useCallback(
    (draft: TaskDraft): Task => {
      const task: Task = {
        ...draft,
        id: createId('task'),
        createdAt: todayISO(),
      }
      setTasks((current) => [task, ...current])
      return task
    },
    [setTasks],
  )

  const toggleTask = useCallback(
    (taskId: string): void => {
      setTasks((current) =>
        current.map((task) => {
          if (task.id !== taskId) return task
          const isDone = task.status === 'done'
          return {
            ...task,
            status: isDone ? 'in-progress' : 'done',
            completedAt: isDone ? undefined : todayISO(),
          }
        }),
      )
    },
    [setTasks],
  )

  const addMember = useCallback(
    (draft: MemberDraft): Member => {
      const member: Member = {
        ...draft,
        id: createId('member'),
        presence: 'online',
        accent: ACCENT_KEYS[members.length % ACCENT_KEYS.length] ?? 'sage',
        joinedAt: todayISO(),
      }
      setMembers((current) => [...current, member])
      return member
    },
    [members.length, setMembers],
  )

  const updateProfile = useCallback(
    (nextProfile: UserProfile): void => {
      setProfile(nextProfile)
    },
    [setProfile],
  )

  const updateSettings = useCallback(
    (nextSettings: Partial<WorkspaceSettings>): void => {
      setSettings((current) => ({ ...current, ...nextSettings }))
    },
    [setSettings],
  )

  const resetWorkspace = useCallback((): void => {
    setProjects(seedProjects)
    setTasks(seedTasks)
    setMembers(seedMembers)
    setProfile(seedProfile)
    setSettings(seedSettings)
  }, [setMembers, setProfile, setProjects, setSettings, setTasks])

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      projects,
      tasks,
      members,
      profile,
      settings,
      addProject,
      updateProject,
      addTask,
      toggleTask,
      addMember,
      updateProfile,
      updateSettings,
      resetWorkspace,
    }),
    [
      addMember,
      addProject,
      addTask,
      members,
      profile,
      projects,
      resetWorkspace,
      settings,
      tasks,
      toggleTask,
      updateProfile,
      updateProject,
      updateSettings,
    ],
  )

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
}
