import { useState } from 'react'
import { Braces, Plus } from 'lucide-react'
import { services } from '../data/portfolio'
import { SectionBadge } from './SectionBadge'

export function Services() {
  const [openId, setOpenId] = useState(services[0]?.id ?? '')

  return (
    <section id="services" className="border-t border-line bg-tone">
      <div className="container-x section-y">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionBadge index="03" label="Capabilities" className="text-ink/70" />

            <h2 className="display mt-8 text-[clamp(2.55rem,4.8vw,4rem)]">
              MERN-first.
              <span className="script mt-1 block text-[1.02em] leading-[0.9]">
                Full-stack when it matters.
              </span>
            </h2>

            <p className="mt-6 max-w-[38ch] text-[14px] leading-[1.7] text-muted sm:text-[15px]">
              I build with React, Node, Express, and MongoDB—and bring in Python/FastAPI when a
              product needs AI or data work.
            </p>

            <div className="mt-10 inline-grid h-20 w-20 place-items-center rounded-full border border-accent/30 bg-accent/10 text-accent sm:h-24 sm:w-24">
              <Braces className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true" strokeWidth={1.6} />
            </div>
          </div>

          <div className="border-t border-ink/70">
            {services.map((service, index) => {
              const open = openId === service.id
              const panelId = `service-panel-${service.id}`

              return (
                <div key={service.id} className="border-b border-ink/15">
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? '' : service.id)}
                    aria-expanded={open}
                    aria-controls={panelId}
                    className="group flex w-full items-start gap-4 py-6 text-left sm:gap-7 sm:py-7"
                  >
                    <span className="mt-1.5 shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:text-[10px]">
                      0{index + 1}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-[clamp(1.2rem,2.3vw,1.55rem)] font-semibold leading-tight tracking-[-0.035em]">
                        {service.title}
                      </span>
                      <span className="mt-1.5 block max-w-[54ch] text-[12.5px] leading-[1.65] text-muted sm:text-[13px]">
                        {service.description}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        open
                          ? 'rotate-45 border-accent bg-accent text-[#17130F]'
                          : 'border-ink/30 text-ink group-hover:border-ink'
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    aria-hidden={!open}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="flex flex-wrap gap-2 pb-7 pl-9 sm:pl-[4.25rem]">
                        {service.deliverables.map((deliverable) => (
                          <li
                            key={deliverable}
                            className="rounded-full border border-ink/15 bg-paper px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted sm:text-[10px]"
                          >
                            {deliverable}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
