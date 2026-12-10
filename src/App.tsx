import { useCallback, useEffect, useState } from 'react'
import { About } from './components/About'
import { CommandPalette } from './components/CommandPalette'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Navbar } from './components/Navbar'
import { Services } from './components/Services'
import { ToastProvider } from './components/Toast'
import { Work } from './components/Work'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [paletteOpen, setPaletteOpen] = useState(false)

  const openPalette = useCallback(() => setPaletteOpen(true), [])
  const closePalette = useCallback(() => setPaletteOpen(false), [])

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((current) => !current)
      }
    }

    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <ToastProvider>
      <div className="min-h-dvh bg-paper">
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <main id="main" tabIndex={-1} className="focus:outline-none">
          <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenPalette={openPalette} />
          <Hero />

          <Marquee />
          <Work />
          <Experience />
          <Services />
          <About />
          <Contact />
        </main>

        <CommandPalette
          open={paletteOpen}
          onClose={closePalette}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      </div>
    </ToastProvider>
  )
}
