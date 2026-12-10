import type { Project } from '../data/portfolio'

function ClausePreview() {
  return (
    <div className="w-full max-w-[470px] -rotate-[3deg] rounded-xl border border-[#17130F]/20 bg-[#FFFDF7] p-4 text-[#17130F] shadow-[0_24px_60px_-30px_rgba(23,19,15,0.45)] sm:p-5">
      <div className="flex items-center justify-between gap-3 border-b border-[#17130F]/15 pb-3 font-mono text-[8px] uppercase tracking-[0.16em] text-[#777066] sm:text-[9px]">
        <span>clauseguard / analysis</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2F2E7] px-2 py-1 text-[#2F7A45]">
          <span className="h-1 w-1 rounded-full bg-[#4AB96B]" aria-hidden="true" />
          RAG
        </span>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#777066] sm:text-[9px]">
            Agreement
          </p>
          <p className="mt-1 truncate text-[13px] font-semibold leading-tight sm:text-[14px]">
            loan-agreement.pdf
          </p>
          <p className="mt-1 font-mono text-[8px] text-[#777066]">
            Clause extraction · risk review
          </p>
        </div>

        <div className="relative h-16 w-16 shrink-0">
          <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke="#17130F"
              strokeOpacity="0.1"
              strokeWidth="3"
            />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              stroke="#C8874E"
              strokeWidth="3"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="64 100"
            />
          </svg>
          <span className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[13px] font-bold leading-none">AI</span>
            <span className="font-mono text-[6px] uppercase tracking-[0.1em] text-[#777066]">
              review
            </span>
          </span>
        </div>
      </div>

      <div className="mt-4 border-t border-[#17130F]/10 pt-3">
        {[
          ['HIGH', 'Prepayment penalty', 'Flagged', 'bg-[#FDECEA] text-[#8A1C13]'],
          ['MED', 'Variable APR', 'Review', 'bg-[#FFF4D6] text-[#7A4B00]'],
          ['LOW', 'Governing law', 'Clear', 'bg-[#E2F2E7] text-[#1D5B32]'],
        ].map(([level, label, state, tone]) => (
          <div
            key={label}
            className="flex items-center gap-2 border-b border-[#17130F]/10 py-2.5 last:border-b-0"
          >
            <span
              className={`rounded px-1.5 py-1 font-mono text-[6.5px] font-medium tracking-[0.08em] ${tone}`}
            >
              {level}
            </span>
            <span className="flex-1 truncate text-[10px] font-medium sm:text-[11px]">{label}</span>
            <span className="font-mono text-[8px] text-[#777066]">{state}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#17130F]/10 pt-3 font-mono text-[7px] uppercase tracking-[0.12em] text-[#777066] sm:text-[8px]">
        <span>Semantic search ready</span>
        <span>Clause-level insight</span>
      </div>
    </div>
  )
}

function CommercePreview() {
  return (
    <div className="w-full max-w-[470px] rotate-[2.5deg] rounded-xl border border-[#17130F]/20 bg-[#FBF8F1] p-4 text-[#17130F] shadow-[0_24px_60px_-30px_rgba(23,19,15,0.45)] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#17130F]/15 pb-3">
        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em]">
          tamarind / dashboard
        </span>
        <span className="rounded-full bg-[#E2F2E7] px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-[#2F7A45] sm:text-[8px]">
          Production
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#777066] sm:text-[9px]">
            Store overview
          </p>
          <p className="mt-1 text-[clamp(1.65rem,4.6vw,2.3rem)] font-bold leading-none tracking-[-0.055em]">
            Commerce
          </p>
        </div>
        <span className="rounded-full bg-[#E2F2E7] px-2 py-1 font-mono text-[8px] text-[#2F7A45]">
          End to end
        </span>
      </div>

      <div className="mt-4 flex h-20 items-end gap-1.5 sm:h-24">
        {[38, 55, 44, 68, 58, 82, 72, 94, 76, 88, 100, 92].map((height, index) => (
          <span
            key={index}
            className={`flex-1 rounded-t ${index === 10 ? 'bg-[#C8874E]' : 'bg-[#17130F]/15'}`}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>

      <div className="mt-4 border-t border-[#17130F]/10 pt-3">
        {[
          ['Catalog & variants', 'Product data'],
          ['Checkout & payments', 'Razorpay'],
          ['Order tracking', 'Admin'],
        ].map(([feature, detail]) => (
          <div
            key={feature}
            className="flex items-center gap-2 border-b border-[#17130F]/10 py-2 last:border-b-0"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4AB96B]" aria-hidden="true" />
            <span className="flex-1 truncate text-[10px] font-medium sm:text-[11px]">
              {feature}
            </span>
            <span className="font-mono text-[7px] text-[#777066] sm:text-[8px]">{detail}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#17130F]/10 pt-3 font-mono text-[7px] uppercase tracking-[0.12em] text-[#777066] sm:text-[8px]">
        <span>Razorpay · Secure checkout</span>
        <span>React · Redux · Node</span>
      </div>
    </div>
  )
}

function LearningPreview() {
  return (
    <div className="flex w-full max-w-[470px] -rotate-[2deg] overflow-hidden rounded-xl border border-[#17130F]/20 bg-[#FBF8F1] text-[#17130F] shadow-[0_24px_60px_-30px_rgba(23,19,15,0.45)]">
      <div className="flex w-10 shrink-0 flex-col items-center gap-5 border-r border-[#17130F]/15 bg-[#17130F] py-3 sm:w-12">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#C8874E] text-[10px] font-bold text-[#17130F]">
          L
        </span>
        <span className="h-px w-4 bg-[#F4F1E7]/30" aria-hidden="true" />
        <span className="h-px w-4 bg-[#F4F1E7]/15" aria-hidden="true" />
        <span className="h-px w-4 bg-[#F4F1E7]/15" aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 border-b border-[#17130F]/15 pb-3">
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#777066] sm:text-[9px]">
            learnabyte / tutor
          </span>
          <span className="rounded-full bg-[#E2F2E7] px-2 py-1 font-mono text-[7px] uppercase tracking-[0.1em] text-[#2F7A45] sm:text-[8px]">
            MERN
          </span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#777066] sm:text-[9px]">
              Learning platform
            </p>
            <p className="mt-1 text-[clamp(1.5rem,4vw,2rem)] font-bold leading-none tracking-[-0.05em]">
              Courses
            </p>
          </div>
          <span className="rounded-full bg-[#E2F2E7] px-2 py-1 font-mono text-[8px] text-[#2F7A45]">
            Role-based
          </span>
        </div>

        <div className="mt-4 space-y-3">
          {[
            ['React Fundamentals', 'Frontend', 'w-[78%]'],
            ['Node & APIs', 'Backend', 'w-[64%]'],
            ['MongoDB Basics', 'Database', 'w-[51%]'],
          ].map(([course, track, width]) => (
            <div key={course}>
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[10px] font-medium sm:text-[11px]">{course}</span>
                <span className="font-mono text-[7px] text-[#777066] sm:text-[8px]">{track}</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#17130F]/10">
                <span className={`block h-full rounded-full bg-[#C8874E] ${width}`} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#17130F]/10 pt-3 font-mono text-[7px] uppercase tracking-[0.12em] text-[#777066] sm:text-[8px]">
          <span>Course marketplace · MERN</span>
          <span>Auth · Payments</span>
        </div>
      </div>
    </div>
  )
}

function ScreenshotPreview({ project }: { project: Project }) {
  if (!project.previewImage) return null

  const host = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : 'live preview'

  return (
    <div className="w-full max-w-[470px] overflow-hidden rounded-xl border border-[#17130F]/20 bg-[#FBF8F1] text-[#17130F] shadow-[0_24px_60px_-30px_rgba(23,19,15,0.55)]">
      <div className="flex items-center gap-1.5 border-b border-[#17130F]/15 bg-[#EFE9DA] px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#17130F]/15" aria-hidden="true" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#17130F]/15" aria-hidden="true" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#17130F]/15" aria-hidden="true" />
        <span className="ml-2 min-w-0 flex-1 truncate font-mono text-[8px] uppercase tracking-[0.14em] text-[#777066]">
          {host}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E2F2E7] px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-[#2F7A45]">
          <span className="h-1 w-1 rounded-full bg-[#4AB96B]" aria-hidden="true" />
          Live
        </span>
      </div>
      <img
        src={project.previewImage}
        alt={`${project.title} live storefront`}
        width={1440}
        height={1000}
        loading="lazy"
        decoding="async"
        className="aspect-[1440/1000] w-full object-cover object-top"
      />
    </div>
  )
}

export function WorkPreview({ project }: { project: Project }) {
  if (project.previewImage) return <ScreenshotPreview project={project} />
  if (project.preview === 'commerce') return <CommercePreview />
  if (project.preview === 'learning') return <LearningPreview />
  return <ClausePreview />
}