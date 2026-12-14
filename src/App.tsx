import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { AppErrorBoundary } from '@/components/ui/AppErrorBoundary'
import { ToastProvider } from '@/context/ToastProvider'
import { WorkspaceProvider } from '@/context/WorkspaceProvider'

const DashboardPage = lazy(async () => ({
  default: (await import('@/pages/DashboardPage')).DashboardPage,
}))
const ProjectsPage = lazy(async () => ({
  default: (await import('@/pages/ProjectsPage')).ProjectsPage,
}))
const ProjectDetailsPage = lazy(async () => ({
  default: (await import('@/pages/ProjectDetailsPage')).ProjectDetailsPage,
}))
const TasksPage = lazy(async () => ({
  default: (await import('@/pages/TasksPage')).TasksPage,
}))
const TeamPage = lazy(async () => ({
  default: (await import('@/pages/TeamPage')).TeamPage,
}))
const ReportsPage = lazy(async () => ({
  default: (await import('@/pages/ReportsPage')).ReportsPage,
}))
const SettingsPage = lazy(async () => ({
  default: (await import('@/pages/SettingsPage')).SettingsPage,
}))
const NotFoundPage = lazy(async () => ({
  default: (await import('@/pages/NotFoundPage')).NotFoundPage,
}))

export default function App() {
  return (
    <AppErrorBoundary>
      <ToastProvider>
        <WorkspaceProvider>
          <Routes>
            <Route element={<AppShell />}>
              <Route index element={<DashboardPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="projects/:projectId" element={<ProjectDetailsPage />} />
              <Route path="tasks" element={<TasksPage />} />
              <Route path="team" element={<TeamPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </WorkspaceProvider>
      </ToastProvider>
    </AppErrorBoundary>
  )
}
