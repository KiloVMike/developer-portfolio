import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  FileText,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react'
import { navLinks, profile, sectionIds } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'
import type { Theme } from '../hooks/useTheme'
import { SocialLinks } from './SocialLinks'

interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
  onOpenPalette: () => void
}

export function Navbar({ theme, onToggleTheme, onOpenPalette }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const desktop = window.matchMedia('(min-width: 1024px)')
    const handleResize = () => {
      if (desktop.matches) setOpen(false)
    }

    document.addEventListener('keydown', handleKey)
    desktop.addEventListener('change', handleResize)

    return () => {
      document.removeEventListener('keydown', handleKey)
      desktop.removeEventListener('change', handleResize)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-xl">
        <div className="mx-auto flex h-20 w-full max-w-page items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#home"
            onClick={closeMenu}
            className="group flex min-w-0 items-center gap-2.5"
            aria-label={`${profile.name} — back to top`}
          >
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-accent/40 bg-accent/10 font-serif text-[18px] italic text-accent"
            >
              K
            </span>
            <span className="truncate text-[15px] font-semibold tracking-[-0.02em]">
              {profile.brand}
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-5 lg:flex xl:gap-7"
          >
            {navLinks.map((link) => {
              const isActive = active === link.href.replace('#', '')

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 font-mono text-[9px] uppercase tracking-[0.16em] transition-colors xl:text-[10px] ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="hidden h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink xl:inline-grid"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink md:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Résumé
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <a
              href="#contact"
              className="btn btn-accent hidden min-h-10 px-4 py-2 text-[12px] md:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink lg:hidden"
            >
              {open ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[100] flex flex-col bg-paper text-ink lg:hidden"
        >
          <div className="flex h-20 shrink-0 items-center justify-between border-b border-line px-5">
            <a href="#home" onClick={closeMenu} className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 place-items-center rounded-full border border-accent/40 bg-accent/10 font-serif text-[18px] italic text-accent"
              >
                K
              </span>
              <span className="text-[15px] font-semibold">{profile.brand}</span>
            </a>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="inline-grid h-10 w-10 place-items-center rounded-full border border-line text-muted"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="container-x flex flex-1 flex-col justify-center overflow-y-auto py-8"
          >
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="group flex items-center justify-between border-b border-line py-5"
              >
                <span className="text-[clamp(2rem,9vw,3rem)] font-bold leading-none tracking-[-0.05em]">
                  {link.label}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="container-x flex shrink-0 flex-col gap-3 pb-8">
            <a href="#contact" onClick={closeMenu} className="btn btn-accent w-full">
              Let&apos;s talk
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="btn btn-outline w-full"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Résumé
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  closeMenu()
                  onOpenPalette()
                }}
                className="btn btn-outline w-full"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                Search
              </button>
            </div>

            <SocialLinks className="mt-3 justify-center" tone="default" />
          </div>
        </div>
      ) : null}
    </>
  )
}
