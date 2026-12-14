import { useCallback } from 'react'
import { useToast } from './useToast'
import { useWorkspace } from './useWorkspace'

export function useTaskToggle() {
  const { tasks, toggleTask } = useWorkspace()
  const { showToast } = useToast()

  return useCallback(
    (taskId: string) => {
      const task = tasks.find((item) => item.id === taskId)
      toggleTask(taskId)
      if (task?.status === 'done') {
        showToast('وظیفه دوباره به جریان کار برگشت.', 'info')
      } else {
        showToast('وظیفه با موفقیت تکمیل شد.')
      }
    },
    [showToast, tasks, toggleTask],
  )
}
