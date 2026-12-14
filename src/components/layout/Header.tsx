import { Menu, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NotificationMenu } from './NotificationMenu'
import { ProfileMenu } from './ProfileMenu'
import { SearchDialog } from './SearchDialog'
import { BrandLogo } from './BrandLogo'

interface HeaderProps {
  onOpenMenu: () => void
}

export function Header({ onOpenMenu }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const handleShortcut = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }

    document.addEventListener('keydown', handleShortcut)
    return () => document.removeEventListener('keydown', handleShortcut)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-30 mx-auto w-full max-w-[1440px] px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8 lg:pt-5">
        <div className="glass-header flex h-16 items-center justify-between gap-3 rounded-2xl border border-line/85 px-2.5 shadow-[0_1px_2px_rgba(25,39,32,0.025),0_18px_36px_-32px_rgba(25,39,32,0.25)] sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="باز کردن منوی اصلی"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25 lg:hidden"
            >
              <Menu size={19} aria-hidden="true" />
            </button>

            <div className="lg:hidden">
              <BrandLogo compact linked />
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="جستجو در فضای کاری، Ctrl به‌همراه K"
              className="hidden h-10 w-[270px] items-center gap-2.5 rounded-xl border border-line/80 bg-canvas/60 px-3 text-start text-[11px] text-muted-soft transition-all duration-200 hover:border-line-strong hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/20 md:flex xl:w-[330px]"
            >
              <Search size={15} className="shrink-0" aria-hidden="true" />
              <span className="flex-1 truncate">جستجو در فضای کاری…</span>
              <kbd className="rounded-md border border-line-strong/70 bg-surface px-1.5 py-0.5 font-sans text-[9px] font-medium text-muted-soft">
                Ctrl K
              </kbd>
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="جستجو"
              className="inline-flex size-10 items-center justify-center rounded-xl text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25 md:hidden"
            >
              <Search size={18} aria-hidden="true" />
            </button>

            <span className="hidden items-center gap-1.5 rounded-full border border-line/70 bg-surface/70 px-2.5 py-1.5 text-[9px] font-medium text-muted lg:flex">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
              </span>
              در حال همکاری
            </span>

            <NotificationMenu />
            <div className="mx-0.5 hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
            <ProfileMenu />
          </div>
        </div>
      </header>

      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
    </>
  )
}
