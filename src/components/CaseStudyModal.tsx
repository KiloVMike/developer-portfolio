import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { CaseStudyMedia, Project } from '../data/portfolio'
import { CaseStudyDiagram } from './CaseStudyDiagram'
import { WorkPreview } from './WorkPreview'

interface CaseStudyModalProps {
  project: Project | null
  onClose: () => void
}

function MediaFigure({ media }: { media: CaseStudyMedia }) {
  if (media.orientation === 'mobile') {
    return (
      <figure className="overflow-hidden rounded-xl border border-line bg-tone">
        <div className="flex justify-center p-4 sm:p-6">
          <img
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            loading="lazy"
            decoding="async"
            className="max-h-[520px] w-auto rounded-lg border border-line"
          />
        </div>
        <figcaption className="border-t border-line px-4 py-3 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
          {media.caption}
        </figcaption>
      </figure>
    )
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-tone">
      <img
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading="lazy"
        decoding="async"
        className="h-auto w-full"
      />
      <figcaption className="border-t border-line px-4 py-3 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
        {media.caption}
      </figcaption>
    </figure>
  )
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!project?.caseStudy) return

    previouslyFocused.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => closeRef.current?.focus(), 20)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable || focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused.current?.focus()
    }
  }, [project, onClose])

  if (!project || !project.caseStudy) return null

  const study = project.caseStudy
  const primaryHref = project.liveUrl ?? project.sourceUrl

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-[120]"
    >
      <button
        type="button"
        aria-label="Close case study"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/80 backdrop-blur-sm"
      />
      <div className="relative flex h-full items-start justify-center p-3 sm:p-6">
        <div
          ref={panelRef}
          className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-5xl overflow-x-hidden overflow-y-auto rounded-[24px] border border-line bg-paper text-ink shadow-soft sm:max-h-[calc(100dvh-3rem)] sm:rounded-[28px]"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-paper/95 px-5 py-4 backdrop-blur-xl sm:px-8">
            <div className="min-w-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                Case study · {project.category}
              </p>
              <h2
                id="case-study-title"
                className="mt-1 truncate text-[18px] font-semibold tracking-[-0.03em] sm:text-[22px]"
              >
                {project.title}
              </h2>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {primaryHref ? (
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent/50 hover:text-ink sm:inline-flex"
                >
                  {project.liveUrl ? 'Live site' : 'Source code'}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : null}
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="px-5 py-8 sm:px-8 sm:py-10 lg:px-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  Problem
                </p>
                <p className="mt-3 text-[15px] leading-[1.75] text-ink sm:text-base">
                  {study.problem}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-line bg-tone p-3">
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                      Year
                    </p>
                    <p className="mt-1 text-[13px] font-medium text-ink">{project.year}</p>
                  </div>
                  <div className="rounded-xl border border-line bg-tone p-3">
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                      Focus
                    </p>
                    <p className="mt-1 text-[13px] font-medium text-ink">{project.metricLabel}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  What I built
                </p>
                <ul className="mt-3 space-y-2.5">
                  {study.build.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-muted"
                    >
                      <span
                        className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 border-t border-line pt-8">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                Architecture
              </p>
              <p className="mt-3 max-w-[70ch] text-[14px] leading-[1.75] text-muted">
                {study.architecture.summary}
              </p>
              <CaseStudyDiagram architecture={study.architecture} />
            </div>

            {study.media.length > 0 ? (
              <div className="mt-10 border-t border-line pt-8">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  Product screenshots
                </p>
                <div className="mt-4 space-y-4">
                  {study.media.map((media) => (
                    <MediaFigure key={media.src} media={media} />
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-10 border-t border-line pt-8">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  Interface
                </p>
                <div className="mt-4 grid items-center gap-6 rounded-2xl border border-line bg-tone p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]">
                  <div>
                    <p className="text-[15px] font-medium text-ink">Interface preview</p>
                    <p className="mt-2 max-w-[36ch] text-[13px] leading-[1.7] text-muted">
                      {study.mediaNote ??
                        'Real UI screenshots and a demo are the next step. The flow above reflects the shipped implementation.'}
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <div className="scale-90 sm:scale-100">
                      <WorkPreview project={project} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-2">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  Outcome
                </p>
                <ul className="mt-3 space-y-2.5">
                  {study.outcome.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-muted"
                    >
                      <span
                        className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  What I&apos;d improve
                </p>
                <ul className="mt-3 space-y-2.5">
                  {study.improvements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-muted"
                    >
                      <span
                        className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rotate-45 border border-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
