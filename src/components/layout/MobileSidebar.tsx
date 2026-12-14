import { createPortal } from 'react-dom'
import { useDialogFocus } from '@/hooks/useDialogFocus'
import { SidebarContent } from './SidebarContent'

interface MobileSidebarProps {
  open: boolean
  onClose: () => void
}

export function MobileSidebar({ open, onClose }: MobileSidebarProps) {
  const containerRef = useDialogFocus<HTMLDivElement>(open, onClose)

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[80] lg:hidden">
      <div
        className="modal-backdrop absolute inset-0 bg-[#091b15]/50 backdrop-blur-[3px]"
        onMouseDown={onClose}
        aria-hidden="true"
      />
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="منوی اصلی"
        tabIndex={-1}
        className="drawer-panel workspace-sidebar absolute inset-y-0 right-0 flex w-[88vw] max-w-[320px] flex-col overflow-hidden rounded-l-[28px] border-l border-white/[0.07] px-4 py-5 shadow-[-30px_0_80px_-40px_rgba(0,0,0,0.8)] outline-none"
      >
        <SidebarContent onNavigate={onClose} onClose={onClose} showClose />
      </div>
    </div>,
    document.body,
  )
}
