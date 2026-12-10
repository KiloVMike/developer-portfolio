import { ArrowRight } from 'lucide-react'
import type { CaseStudyArchitecture, CaseStudyStep } from '../data/portfolio'

function StepCard({
  step,
  index,
  accent,
}: {
  step: CaseStudyStep
  index: number
  accent: boolean
}) {
  return (
    <div
      className={`min-w-[100px] rounded-xl border p-3 ${
        accent ? 'border-accent/40 bg-accent/10' : 'border-line bg-tone'
      }`}
    >
      <p
        className={`font-mono text-[7px] uppercase tracking-[0.14em] ${
          accent ? 'text-accent' : 'text-muted'
        }`}
      >
        {String(index + 1).padStart(2, '0')}
      </p>
      <p className="mt-1.5 text-[12px] font-semibold leading-tight text-ink">{step.label}</p>
      <p className="mt-1 text-[10px] leading-[1.45] text-muted">{step.detail}</p>
    </div>
  )
}

function SupportingLayer({ items }: { items: CaseStudyStep[] }) {
  if (items.length === 0) return null

  return (
    <div className="mt-4">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
        Supporting layer
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item.label}
            className="rounded-full border border-line bg-paper px-3 py-1.5 text-[11px] leading-none text-muted"
          >
            <span className="font-medium text-ink">{item.label}</span>
            <span className="mx-1 opacity-40">·</span>
            {item.detail}
          </span>
        ))}
      </div>
    </div>
  )
}

function PipelineDiagram({ architecture }: { architecture: CaseStudyArchitecture }) {
  const accentIndex =
    architecture.kind === 'pipeline'
      ? architecture.flow.findIndex((step) => step.label === 'RAG + ML')
      : 0

  return (
    <div className="mt-5">
      <div className="flex items-stretch gap-2 overflow-x-auto pb-2">
        {architecture.flow.map((step, index) => (
          <div key={step.label} className="flex items-center gap-2">
            <StepCard step={step} index={index} accent={index === accentIndex} />
            {index < architecture.flow.length - 1 ? (
              <ArrowRight className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            ) : null}
          </div>
        ))}
      </div>
      <SupportingLayer items={architecture.supporting} />
    </div>
  )
}

function SideCard({ eyebrow, step }: { eyebrow: string; step: CaseStudyStep }) {
  return (
    <div className="rounded-xl border border-line bg-tone p-4">
      <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">{eyebrow}</p>
      <p className="mt-2 text-[14px] font-semibold text-ink">{step.label}</p>
      <p className="mt-1 text-[12px] leading-[1.6] text-muted">{step.detail}</p>
    </div>
  )
}

function TwoSidedDiagram({ architecture }: { architecture: CaseStudyArchitecture }) {
  const [student, backend, tutor] = architecture.flow
  if (!student || !backend || !tutor) return null

  return (
    <div className="mt-5">
      <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
        <SideCard eyebrow="Student side" step={student} />
        <div className="flex items-center justify-center gap-2">
          <ArrowRight className="hidden h-4 w-4 text-accent lg:block" aria-hidden="true" />
          <div className="w-full rounded-xl border border-accent/40 bg-accent/10 p-4 text-center lg:w-auto lg:min-w-[200px]">
            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
              Shared backend
            </p>
            <p className="mt-2 text-[14px] font-semibold text-ink">{backend.label}</p>
            <p className="mt-1 text-[11px] leading-[1.5] text-muted">{backend.detail}</p>
          </div>
          <ArrowRight className="hidden h-4 w-4 text-accent lg:block" aria-hidden="true" />
        </div>
        <SideCard eyebrow="Tutor side" step={tutor} />
      </div>
      <SupportingLayer items={architecture.supporting} />
    </div>
  )
}

export function CaseStudyDiagram({ architecture }: { architecture: CaseStudyArchitecture }) {
  if (architecture.kind === 'two-sided') return <TwoSidedDiagram architecture={architecture} />
  return <PipelineDiagram architecture={architecture} />
}
