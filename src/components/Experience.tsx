import { ArrowUpRight } from 'lucide-react'
import { experiences } from '../data/portfolio'
import { SectionBadge } from './SectionBadge'

export function Experience() {
  return (
    <section id="experience" className="border-t border-line bg-paper">
      <div className="container-x section-y">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionBadge index="02" label="Experience" className="text-ink/70" />

            <h2 className="display mt-8 text-[clamp(2.55rem,4.8vw,4rem)]">
              Production experience.
              <span className="script mt-1 block text-[1.02em] leading-[0.9]">
                Strong fundamentals.
              </span>
            </h2>

            <p className="mt-6 max-w-[36ch] text-[14px] leading-[1.7] text-muted sm:text-[15px]">
              A live commerce internship, an MCA in progress, and a computer science foundation—built
              around shipping real products.
            </p>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Production-first
            </div>
          </div>

          <ol className="relative" aria-label="Experience timeline">
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-0 top-2 w-px bg-line"
            />

            {experiences.map((item) => (
              <li key={item.id} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-accent bg-paper"
                />

                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    {item.period}
                  </span>
                  <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                    {item.type}
                  </span>
                  {item.result ? (
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                      Result {item.result}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-3 text-[clamp(1.4rem,2.5vw,1.9rem)] font-semibold leading-tight tracking-[-0.04em]">
                  {item.role}
                </h3>
                <p className="mt-1 text-[13px] text-muted sm:text-[14px]">{item.organization}</p>
                <p className="mt-3 max-w-[56ch] text-[13px] leading-[1.7] text-muted">
                  {item.summary}
                </p>

                {item.highlights.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-[12.5px] leading-[1.6] text-muted sm:text-[13px]"
                      >
                        <span
                          className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.liveUrl ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 border-b border-ink/30 pb-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink hover:text-accent sm:text-[10px]"
                  >
                    {item.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
