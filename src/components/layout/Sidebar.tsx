import { SidebarContent } from './SidebarContent'

export function Sidebar() {
  return (
    <aside className="workspace-sidebar fixed inset-y-4 right-4 z-40 hidden w-[268px] flex-col rounded-[28px] border border-white/[0.06] px-4 py-5 shadow-[0_30px_80px_-30px_rgba(8,31,24,0.7)] lg:flex">
      <SidebarContent />
    </aside>
  )
}
