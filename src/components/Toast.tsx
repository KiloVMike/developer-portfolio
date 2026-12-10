import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { ToastContext } from '../hooks/useToast'

interface ToastState {
  id: number
  text: string
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null)

  const notify = useCallback((text: string) => {
    setToast((current) => ({ id: (current?.id ?? 0) + 1, text }))
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[120] flex justify-center px-5">
        {toast ? (
          <div
            key={toast.id}
            role="status"
            aria-live="polite"
            className="animate-toast-in rounded-full border border-accent/40 bg-tone px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink shadow-soft"
          >
            {toast.text}
          </div>
        ) : null}
      </div>
    </ToastContext.Provider>
  )
}
