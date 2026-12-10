import { ArrowDownRight, ArrowUpRight, FileText, Github, Linkedin, MapPin } from 'lucide-react'
import { aboutStats, profile, projects } from '../data/portfolio'

const STACK = ['React', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'Python']
const FEATURED = projects[0]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 18%, rgb(var(--accent-rgb) / 0.18), transparent 42%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-ink opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="container-x relative py-16 sm:py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="animate-rise-in lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <span>{profile.role}</span>
            </div>

            <h1 className="mt-8 max-w-[760px] text-[clamp(3rem,7.4vw,6.6rem)] font-semibold leading-[0.92] tracking-[-0.065em] text-ink">
              I build MERN products
              <span className="block">
                that <span className="script text-[1.04em]">ship.</span>
              </span>
            </h1>

            <p className="mt-7 max-w-[580px] text-[15px] leading-[1.75] text-muted sm:text-base">
              {profile.bio}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="#work" className="btn btn-accent min-h-12 px-6 text-[13px]">
                View selected work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline min-h-12 px-6 text-[13px]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Download résumé
                <span className="sr-only">(PDF, opens in a new tab)</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 px-1 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
              >
                or email me
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <dl className="mt-12 grid max-w-[560px] grid-cols-3 gap-4 border-t border-line pt-6">
              {aboutStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[clamp(1.45rem,2.8vw,2rem)] font-semibold leading-none tracking-[-0.05em] text-ink">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 font-mono text-[8px] uppercase leading-[1.5] tracking-[0.14em] text-muted">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-rise-in [animation-delay:120ms] lg:col-span-5">
            <div className="relative mx-auto max-w-[440px]">
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-[40px] bg-accent/10 blur-3xl"
              />

              <div className="relative overflow-hidden rounded-[28px] border border-line bg-tone/80 p-6 shadow-soft backdrop-blur sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-2xl"
                />

                <div className="relative flex items-start justify-between gap-5">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                      Profile
                    </p>
                    <p className="mt-2 text-[21px] font-semibold tracking-[-0.03em] text-ink">
                      {profile.name}
                    </p>
                    <p className="mt-1 text-[13px] text-muted">{profile.role}</p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-accent/30 bg-accent/10 font-serif text-[32px] italic leading-none text-accent"
                  >
                    K
                  </span>
                </div>

                <div className="relative mt-7 flex flex-wrap gap-2">
                  {STACK.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="relative mt-8 divide-y divide-line border-t border-line">
                  <div className="flex items-center justify-between gap-4 py-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                      Flagship project
                    </span>
                    <a
                      href={FEATURED.liveUrl ?? FEATURED.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-ink transition-colors hover:text-accent"
                    >
                      {FEATURED.title}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                      Based in
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-right text-[13px] text-ink">
                      <MapPin className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                      {profile.location}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                      Timezone
                    </span>
                    <span className="text-right text-[13px] text-ink">{profile.timezone}</span>
                  </div>
                </div>

                <div className="relative mt-7 grid grid-cols-2 gap-3">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/social flex items-center gap-2.5 rounded-xl border border-accent/30 bg-gradient-to-br from-accent/35 via-accent/20 to-accent/5 px-3 py-2.5 text-ink shadow-[0_10px_24px_-20px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-[0_16px_30px_-18px_rgba(0,0,0,0.45)] active:translate-y-0"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/15 text-accent transition-all duration-300 group-hover/social:scale-105 group-hover/social:bg-accent group-hover/social:text-[#0C0B0A]">
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 truncate text-[13px] font-semibold tracking-[-0.01em]">
                      GitHub
                    </span>
                    <ArrowUpRight
                      className="ml-auto hidden h-3.5 w-3.5 shrink-0 text-accent/70 transition-all duration-300 group-hover/social:-translate-y-0.5 group-hover/social:translate-x-0.5 group-hover/social:text-accent sm:block"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/social flex items-center gap-2.5 rounded-xl border border-accent/30 bg-gradient-to-br from-accent/35 via-accent/20 to-accent/5 px-3 py-2.5 text-ink shadow-[0_10px_24px_-20px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-[0_16px_30px_-18px_rgba(0,0,0,0.45)] active:translate-y-0"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/15 text-accent transition-all duration-300 group-hover/social:scale-105 group-hover/social:bg-accent group-hover/social:text-[#0C0B0A]">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 truncate text-[13px] font-semibold tracking-[-0.01em]">
                      LinkedIn
                    </span>
                    <ArrowUpRight
                      className="ml-auto hidden h-3.5 w-3.5 shrink-0 text-accent/70 transition-all duration-300 group-hover/social:-translate-y-0.5 group-hover/social:translate-x-0.5 group-hover/social:text-accent sm:block"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
