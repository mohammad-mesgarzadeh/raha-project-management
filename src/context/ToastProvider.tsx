import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { ToastViewport } from '@/components/ui/ToastViewport'
import type { ToastKind, ToastMessage } from '@/types'
import { createId } from '@/utils/id'
import { ToastContext, type ToastContextValue } from './toast-context'

interface ToastProviderProps {
  children: ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const removeToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback((message: string, kind: ToastKind = 'success') => {
    const toast: ToastMessage = { id: createId('toast'), message, kind }
    setToasts((current) => [...current.slice(-2), toast])
  }, [])

  const value = useMemo<ToastContextValue>(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={removeToast} />
    </ToastContext.Provider>
  )
}
