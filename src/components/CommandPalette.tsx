import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import {
  ArrowUpRight,
  Copy,
  FileText,
  Github,
  Linkedin,
  Moon,
  Search,
  Sun,
  type LucideIcon,
} from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'
import type { Theme } from '../hooks/useTheme'
import { scrollToId } from '../lib/motion'
import { useToast } from '../hooks/useToast'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  theme: Theme
  onToggleTheme: () => void
}

interface CommandItem {
  id: string
  label: string
  hint: string
  icon: LucideIcon
  run: () => void
}

export function CommandPalette({ open, onClose, theme, onToggleTheme }: CommandPaletteProps) {
  const { notify } = useToast()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return

    setQuery('')
    setActiveIndex(0)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20)
    const handleKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  const close = () => onClose()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      notify('Email copied to clipboard')
    } catch {
      notify('Copy failed — use the contact form')
    }
    close()
  }

  const commands: CommandItem[] = [
    {
      id: 'home',
      label: 'Back to top',
      hint: 'Home',
      icon: ArrowUpRight,
      run: () => {
        close()
        scrollToId('home')
      },
    },
    ...navLinks.map<CommandItem>((link, index) => ({
      id: `nav-${link.href}`,
      label: `Go to ${link.label}`,
      hint: String(index + 1).padStart(2, '0'),
      icon: ArrowUpRight,
      run: () => {
        close()
        scrollToId(link.href.replace('#', ''))
      },
    })),
    {
      id: 'copy-email',
      label: 'Copy email address',
      hint: 'Copy',
      icon: Copy,
      run: copyEmail,
    },
    {
      id: 'theme',
      label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`,
      hint: 'Theme',
      icon: theme === 'dark' ? Sun : Moon,
      run: () => {
        onToggleTheme()
        close()
      },
    },
    {
      id: 'resume',
      label: 'Open résumé',
      hint: 'PDF',
      icon: FileText,
      run: () => {
        window.open(profile.resumeUrl, '_blank', 'noopener')
        close()
      },
    },
    {
      id: 'github',
      label: 'GitHub',
      hint: '↗',
      icon: Github,
      run: () => {
        window.open(profile.github, '_blank', 'noopener')
        close()
      },
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      hint: '↗',
      icon: Linkedin,
      run: () => {
        window.open(profile.linkedin, '_blank', 'noopener')
        close()
      },
    },
  ]

  const term = query.trim().toLowerCase()
  const filtered = term
    ? commands.filter((command) => command.label.toLowerCase().includes(term))
    : commands
  const currentIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1))

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => Math.min(index + 1, filtered.length - 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => Math.max(index - 1, 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      filtered[currentIndex]?.run()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      close()
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-[110] flex items-start justify-center px-4 pt-[12vh] sm:px-6"
    >
      <button
        type="button"
        aria-label="Close command palette"
        tabIndex={-1}
        onClick={close}
        className="animate-fade-in absolute inset-0 cursor-default bg-black/70 backdrop-blur-md"
      />

      <div className="animate-scale-in relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-tone text-ink shadow-soft">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={handleKeyDown}
            placeholder="Jump to a section or run a command"
            aria-label="Search commands"
            className="w-full bg-transparent text-[13px] text-ink placeholder:text-muted/60 focus:outline-none"
          />
          <kbd className="hidden shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted sm:block">
            Esc
          </kbd>
        </div>

        <ul className="max-h-[56vh] overflow-y-auto py-2" role="listbox" aria-label="Commands">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-[13px] text-muted">
              No commands match “{query}”.
            </li>
          ) : (
            filtered.map((command, index) => {
              const Icon = command.icon
              const isActive = index === currentIndex

              return (
                <li key={command.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={command.run}
                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] transition-colors ${
                      isActive
                        ? 'bg-accent-soft text-ink'
                        : 'text-muted hover:bg-paper hover:text-ink'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="flex-1">{command.label}</span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
                      {command.hint}
                    </span>
                  </button>
                </li>
              )
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[9px] uppercase tracking-wider text-muted">
          <span>↑ ↓ to move</span>
          <span>Enter to run</span>
        </div>
      </div>
    </div>
  )
}
