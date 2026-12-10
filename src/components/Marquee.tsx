import { marqueeItems } from '../data/portfolio'

export function Marquee() {
  return (
    <div
      className="relative overflow-hidden border-y-2 border-[#17130F] bg-[#17130F] py-3.5 text-[#F4F1E7]"
      aria-label="Technologies and disciplines"
    >
      <div className="flex w-max animate-marquee [animation-duration:34s] hover:[animation-play-state:paused]">
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden={group === 1}
            className="flex shrink-0 items-center"
          >
            {marqueeItems.map((item) => (
              <span key={item} className="flex items-center">
                <span className="px-6 font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px]">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-accent"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
