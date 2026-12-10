import { aboutStats, profile } from '../data/portfolio'
import { SectionBadge } from './SectionBadge'

export function About() {
  return (
    <section id="about" className="bg-[#C8874E] py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-card border border-[#17130F]/20 bg-[#F7F2E7] text-[#17130F] shadow-[0_30px_90px_-50px_rgba(0,0,0,0.65)] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[320px] overflow-hidden bg-[#17130F] sm:min-h-[380px] lg:min-h-[560px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center"
            >
              <div className="relative h-[250px] w-[250px] sm:h-[320px] sm:w-[320px] lg:h-[360px] lg:w-[360px]">
                <svg
                  viewBox="0 0 360 360"
                  className="absolute inset-0 h-full w-full animate-orbit text-[#F4F1E7]/25"
                  fill="none"
                >
                  <ellipse
                    cx="180"
                    cy="180"
                    rx="155"
                    ry="64"
                    stroke="currentColor"
                    strokeWidth="1"
                    transform="rotate(32 180 180)"
                  />
                  <ellipse
                    cx="180"
                    cy="180"
                    rx="155"
                    ry="64"
                    stroke="currentColor"
                    strokeWidth="1"
                    transform="rotate(92 180 180)"
                  />
                  <ellipse
                    cx="180"
                    cy="180"
                    rx="155"
                    ry="64"
                    stroke="currentColor"
                    strokeWidth="1"
                    transform="rotate(152 180 180)"
                  />
                </svg>

                <span className="absolute inset-0 grid place-items-center font-serif text-[clamp(8rem,21vw,14.5rem)] font-normal leading-none tracking-[-0.04em] text-accent">
                  K
                </span>
              </div>
            </div>

            <p className="absolute bottom-5 left-5 max-w-[18ch] font-mono text-[8px] uppercase leading-[1.7] tracking-[0.18em] text-[#F4F1E7]/70 sm:bottom-7 sm:left-7 sm:text-[9px]">
              {profile.mantra}
            </p>
          </div>

          <div className="p-6 sm:p-9 lg:p-12">
            <SectionBadge index="04" label="About" className="text-[#17130F]/65" />

            <h2 className="display mt-7 text-[clamp(2.35rem,4.4vw,3.75rem)]">
              Developer brain.
              <span className="script mt-1 block text-[1.02em] leading-[0.9]">
                Product instincts.
              </span>
            </h2>

            <div className="mt-6 space-y-4">
              {profile.about.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="max-w-[58ch] text-[13px] leading-[1.75] text-[#17130F]/65 sm:text-[14px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-[#17130F]/20 pt-6 sm:mt-10 sm:gap-5">
              {aboutStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[clamp(1.5rem,3vw,2rem)] font-bold leading-none tracking-[-0.05em]">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 font-mono text-[7px] uppercase leading-[1.5] tracking-[0.14em] text-[#17130F]/55 sm:text-[8px]">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
