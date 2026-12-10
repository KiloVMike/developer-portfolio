import { ArrowUpRight } from 'lucide-react'
import { socials } from '../data/portfolio'

interface SocialLinksProps {
  className?: string
  tone?: 'default' | 'light'
}

export function SocialLinks({ className = '', tone = 'default' }: SocialLinksProps) {
  const baseColor =
    tone === 'light'
      ? 'text-[#F4F1E7]/55 hover:text-[#D69A5E]'
      : 'text-muted hover:text-accent'

  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}>
      {socials.map(({ label, href, icon }) => {
        const isExternal = icon !== 'mail'

        return (
          <li key={label}>
            <a
              href={href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className={`group inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${baseColor}`}
            >
              {label}
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
              {isExternal ? <span className="sr-only">(opens in a new tab)</span> : null}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
