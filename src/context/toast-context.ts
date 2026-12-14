import { createContext } from 'react'
import type { ToastKind } from '@/types'

export interface ToastContextValue {
  showToast: (message: string, kind?: ToastKind) => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)
