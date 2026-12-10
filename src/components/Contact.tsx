import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Copy, FileText, X } from 'lucide-react'
import { profile } from '../data/portfolio'
import { useToast } from '../hooks/useToast'
import { ContactForm } from './ContactForm'
import { SectionBadge } from './SectionBadge'
import { SocialLinks } from './SocialLinks'

export function Contact() {
  const { notify } = useToast()
  const [formOpen, setFormOpen] = useState(false)
  const year = new Date().getFullYear()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      notify('Email copied to clipboard')
    } catch {
      notify('Copy failed — use the email link')
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-[#17130F] text-[#F4F1E7]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-[#D69A5E]/10 blur-[110px]"
      />

      <div className="container-x relative pb-8 pt-20 sm:pt-24 lg:pt-28">
        <div className="mx-auto max-w-[980px] text-center">
          <SectionBadge
            index="05"
            label="Hiring?"
            className="justify-center text-[#F4F1E7]/55"
          />

          <h2 className="display mt-8 text-[clamp(2.7rem,7.4vw,5.5rem)]">
            Let&apos;s build something
            <span className="script mt-1 block text-[1.03em] leading-[0.88] text-[#D69A5E]">
              worth using.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[520px] text-[14px] leading-[1.7] text-[#F4F1E7]/55">
            I&apos;m available for MERN stack roles. Tell me what you&apos;re building and I&apos;ll
            get back to you.
          </p>

          <div className="mt-9 flex flex-col items-center gap-5">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 border-b border-[#D69A5E] pb-1 text-[15px] font-medium text-[#F4F1E7] transition-colors hover:text-[#D69A5E] sm:text-base"
            >
              {profile.email}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#F4F1E7]/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F1E7]/60 transition-colors hover:border-[#F4F1E7]/50 hover:text-[#F4F1E7]"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy email
              </button>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#F4F1E7]/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F1E7]/60 transition-colors hover:border-[#F4F1E7]/50 hover:text-[#F4F1E7]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Résumé
                <span className="sr-only">(opens in a new tab)</span>
              </a>

              <button
                type="button"
                onClick={() => setFormOpen((value) => !value)}
                aria-expanded={formOpen}
                aria-controls="contact-panel"
                className="btn btn-copper min-h-10 px-4 py-2 text-[11px]"
              >
                {formOpen ? (
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {formOpen ? 'Hide message' : 'Send a message'}
              </button>
            </div>

            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#F4F1E7]/40">
              {profile.location} · {profile.availability}
            </p>
          </div>

          {formOpen ? (
            <div
              id="contact-panel"
              className="animate-scale-in mx-auto mt-10 max-w-2xl rounded-2xl border border-[#17130F]/20 bg-[#F7F2E7] p-5 text-left text-[#17130F] shadow-[0_30px_90px_-40px_rgba(0,0,0,0.8)] sm:p-7"
            >
              <ContactForm />
            </div>
          ) : null}
        </div>

        <footer className="mt-16 border-t border-[#F4F1E7]/15 pt-6 sm:mt-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-[#F4F1E7]/40">
              © {year} {profile.name} · {profile.location}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <SocialLinks tone="light" />
              <a
                href="#home"
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F1E7]/55 transition-colors hover:text-[#D69A5E]"
              >
                Back to top
                <ArrowUp className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}
