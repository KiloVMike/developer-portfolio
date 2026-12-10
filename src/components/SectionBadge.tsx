interface SectionBadgeProps {
  index: string
  label: string
  className?: string
}

export function SectionBadge({ index, label, className = '' }: SectionBadgeProps) {
  return (
    <p
      className={`inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] sm:text-[11px] ${className}`}
    >
      <span
        aria-hidden="true"
        className="grid h-7 w-7 place-items-center rounded-full border border-current text-[9px] tracking-normal"
      >
        {index}
      </span>
      {label}
    </p>
  )
}
