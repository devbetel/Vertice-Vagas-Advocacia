import type { MouseEvent } from 'react'
import { cn } from '../../utils/cn'

type LogoProps = {
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
  className?: string
}

/** Logotipo textual: "Vértice & Vargas" em Instrument Serif + "Advocacia" em mono. */
export function Logo({ onClick, className }: LogoProps) {
  return (
    <a
      href="#inicio"
      onClick={onClick}
      aria-label="Vértice & Vargas Advocacia — ir para o início"
      className={cn(
        'group inline-flex shrink-0 items-baseline gap-1.5 leading-none whitespace-nowrap sm:gap-2',
        className,
      )}
    >
      <span className="font-display text-[1.3rem] tracking-[-0.02em] text-ivory sm:text-[1.55rem]">
        Vértice <em className="text-brass italic">&amp;</em> Vargas
      </span>
      <span className="font-mono text-[0.55rem] font-medium tracking-[0.22em] text-brass uppercase sm:text-[0.6rem] sm:tracking-[0.24em]">
        Advocacia
      </span>
    </a>
  )
}
