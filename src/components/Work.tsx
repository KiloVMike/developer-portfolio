import { useCallback, useState, type CSSProperties } from 'react'
import { ArrowUpRight, BookOpen } from 'lucide-react'
import { profile, projects, type Project, type ProjectTone } from '../data/portfolio'
import { CaseStudyModal } from './CaseStudyModal'
import { SectionBadge } from './SectionBadge'
import { WorkPreview } from './WorkPreview'

const TONE_COLORS: Record<ProjectTone, { accent: string; tint: string; glow: string }> = {
  wine: {
    accent: '#B96868',
    tint: 'rgba(185, 104, 104, 0.22)',
    glow: 'rgba(185, 104, 104, 0.42)',
  },
  copper: {
    accent: '#C8874E',
    tint: 'rgba(200, 135, 78, 0.24)',
    glow: 'rgba(200, 135, 78, 0.44)',
  },
  teal: {
    accent: '#6A9B97',
    tint: 'rgba(106, 155, 151, 0.22)',
    glow: 'rgba(106, 155, 151, 0.42)',
  },
  forest: {
    accent: '#6F9A6A',
    tint: 'rgba(111, 154, 106, 0.22)',
    glow: 'rgba(111, 154, 106, 0.42)',
  },
}

export function Work() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const closeCaseStudy = useCallback(() => setActiveProject(null), [])

  return (
    <section id="work" className="bg-paper">
      <div className="container-x section-y">
        <div className="grid grid-cols-1 gap-x-6 gap-y-7 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-3">
            <SectionBadge index="01" label="Selected work" className="text-ink/70" />
          </div>

          <div className="lg:col-span-6">
            <h2 className="display text-[clamp(2.6rem,5.2vw,4.4rem)]">
              Built end to end.
              <span className="script mt-1 block text-[1.02em] leading-[0.9] [text-wrap:initial]">
                Designed to ship.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <p className="max-w-[34ch] text-[14px] leading-[1.65] text-muted lg:text-right">
              Selected projects across live commerce, AI, and education—built end to end with an
              eye on the details.
            </p>
          </div>
        </div>

        <div className="mt-12 space-y-7 sm:mt-16">
          {projects.map((project, index) => {
            const tone = TONE_COLORS[project.tone]
            const toneStyle = {
              '--tone-accent': tone.accent,
              '--tone-tint': tone.tint,
              '--tone-glow': tone.glow,
            } as CSSProperties
            const href = project.liveUrl ?? project.sourceUrl

            return (
              <article
                key={project.id}
                style={toneStyle}
                className="group relative grid overflow-hidden rounded-card border border-line bg-tone text-ink shadow-soft ring-1 ring-inset ring-ink/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_40px_100px_-45px_rgba(0,0,0,0.55)] lg:grid-cols-2"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 z-20 h-[2px] opacity-80"
                  style={{
                    backgroundImage:
                      'linear-gradient(90deg, transparent, var(--tone-accent), transparent)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage: 'linear-gradient(125deg, var(--tone-tint), transparent 46%)',
                  }}
                />

                <div className="relative z-10 flex min-h-[390px] flex-col p-6 sm:p-9 lg:min-h-[500px] lg:p-10">
                  <div className="flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.18em] sm:text-[10px]">
                    <span
                      className="tabular-nums"
                      style={{ color: 'color-mix(in srgb, var(--tone-accent) 78%, var(--text))' }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor: 'var(--tone-accent)',
                          boxShadow: '0 0 0 4px var(--tone-tint)',
                        }}
                        aria-hidden="true"
                      />
                      {project.category}
                    </span>
                  </div>

                  <div className="mt-14 lg:mt-auto">
                    <h3 className="text-[clamp(2.9rem,5.4vw,4.5rem)] font-bold leading-[0.92] tracking-[-0.06em]">
                      {project.title}
                    </h3>
                    <p className="mt-4 max-w-[38ch] text-[14px] leading-[1.65] text-muted sm:text-[15px]">
                      {project.tagline}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-[12px] leading-[1.5] text-muted sm:text-[13px]"
                        >
                          <span
                            className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full"
                            style={{
                              backgroundColor: 'var(--tone-accent)',
                              boxShadow: '0 0 8px var(--tone-glow)',
                            }}
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-6 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-[var(--tone-accent)] hover:bg-[var(--tone-tint)] hover:text-ink"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex items-center gap-2 sm:gap-3">
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/primary inline-flex min-h-11 min-w-0 flex-1 items-center justify-start gap-2 rounded-full border border-[var(--tone-tint)] px-3 py-2 text-ink shadow-[0_10px_24px_-20px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--tone-accent)] hover:shadow-[0_16px_30px_-18px_var(--tone-glow)] active:translate-y-0 sm:min-h-12 sm:flex-none sm:gap-2.5 sm:px-5"
                          style={{
                            backgroundImage:
                              'linear-gradient(135deg, color-mix(in srgb, var(--tone-accent) 35%, transparent), color-mix(in srgb, var(--tone-accent) 20%, transparent) 50%, color-mix(in srgb, var(--tone-accent) 5%, transparent))',
                          }}
                        >
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[var(--tone-tint)] bg-[var(--tone-tint)] text-[var(--tone-accent)] transition-all duration-300 group-hover/primary:scale-105 group-hover/primary:bg-[var(--tone-accent)] group-hover/primary:text-[#0C0B0A] sm:h-8 sm:w-8">
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="whitespace-nowrap text-[13px] font-semibold tracking-[-0.01em]">
                            <span className="sm:hidden">{project.liveUrl ? 'Live site' : 'Code'}</span>
                            <span className="hidden sm:inline">
                              {project.liveUrl ? 'View live site' : 'View code'}
                            </span>
                          </span>
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ) : null}
                      {project.caseStudy ? (
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          aria-haspopup="dialog"
                          aria-label={`Read the ${project.title} case study`}
                          className="group/secondary inline-flex min-h-11 min-w-0 flex-1 items-center justify-start gap-2 rounded-full border border-[var(--tone-tint)] px-3 py-2 text-ink shadow-[0_10px_24px_-20px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--tone-accent)] hover:shadow-[0_16px_30px_-18px_var(--tone-glow)] active:translate-y-0 sm:min-h-12 sm:flex-none sm:gap-2.5 sm:px-5"
                          style={{
                            backgroundImage:
                              'linear-gradient(135deg, color-mix(in srgb, var(--tone-accent) 35%, transparent), color-mix(in srgb, var(--tone-accent) 20%, transparent) 50%, color-mix(in srgb, var(--tone-accent) 5%, transparent))',
                          }}
                        >
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[var(--tone-tint)] bg-[var(--tone-tint)] text-[var(--tone-accent)] transition-all duration-300 group-hover/secondary:scale-105 group-hover/secondary:bg-[var(--tone-accent)] group-hover/secondary:text-[#0C0B0A] sm:h-8 sm:w-8">
                            <BookOpen className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="whitespace-nowrap text-[13px] font-semibold tracking-[-0.01em]">
                            <span className="sm:hidden">Case study</span>
                            <span className="hidden sm:inline">Read case study</span>
                          </span>
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="relative flex min-h-[330px] items-center justify-center overflow-hidden border-t border-line bg-tone-2 p-6 sm:p-8 lg:min-h-[500px] lg:border-l lg:border-t-0 lg:p-10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.2]"
                    style={{
                      backgroundImage:
                        'linear-gradient(color-mix(in srgb, var(--tone-accent) 28%, var(--border)) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--tone-accent) 28%, var(--border)) 1px, transparent 1px)',
                      backgroundSize: '44px 44px',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.85] transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      backgroundImage:
                        'radial-gradient(90% 90% at 75% 5%, var(--tone-glow), transparent 68%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.65] blur-[72px] transition-opacity duration-500 group-hover:opacity-90"
                    style={{ backgroundColor: 'var(--tone-glow)' }}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute -right-14 -top-14 h-56 w-56 rounded-full border border-current opacity-[0.06] sm:h-72 sm:w-72"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border border-current opacity-[0.06]"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 right-0 select-none text-[clamp(6rem,13vw,11rem)] font-bold leading-none tracking-[-0.08em] opacity-[0.09] transition-opacity duration-500 group-hover:opacity-[0.16]"
                    style={{ color: 'var(--tone-accent)' }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="absolute right-5 top-4 z-10 hidden text-right sm:block sm:right-6 sm:top-4">
                    <p
                      className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold leading-none tracking-[-0.055em]"
                      style={{ color: 'color-mix(in srgb, var(--tone-accent) 76%, var(--text))' }}
                    >
                      {project.metric}
                    </p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                      {project.metricLabel}
                    </p>
                  </div>

                  <div className="relative z-10 flex w-full items-center justify-center transition-transform duration-500 group-hover:scale-[1.02] lg:translate-y-3">
                    <WorkPreview project={project} />
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-8 flex justify-end sm:mt-10">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border-b border-ink/30 pb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink hover:text-accent sm:text-[11px]"
          >
            More projects on GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>

      <CaseStudyModal project={activeProject} onClose={closeCaseStudy} />
    </section>
  )
}

