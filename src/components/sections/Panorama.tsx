import { ArrowUpRight } from 'lucide-react'
import { panorama, site } from '../../data/content'
import { CountUp } from '../motion/CountUp'
import { SectionHeading } from '../ui/SectionHeading'
import { SectionRule } from '../ui/SectionRule'

/**
 * Panorama em números — único bloco claro (papel #EFE9DB) da página.
 * Os três números usam CountUp (rAF, easeOutExpo, 1.4s, disparo único em 40%
 * de visibilidade); sem AOS neste bloco.
 */
export function Panorama() {
  return (
    <section
      id="panorama"
      aria-labelledby="panorama-title"
      className="paper-surface relative bg-paper text-ink"
    >
      <SectionRule tone="paper" />
      <div className="container-site section-space">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <SectionHeading
            id="panorama-title"
            tone="paper"
            eyebrow={panorama.eyebrow}
            title={panorama.title}
            className="lg:col-span-6"
          />
          <p className="max-w-[52ch] text-[1rem] leading-[1.7] text-ink/65 md:text-[1.0625rem] lg:col-span-5 lg:col-start-8 lg:justify-self-end">
            {panorama.subtitle}
          </p>
        </div>

        <dl className="mt-12 grid gap-px overflow-hidden border-y border-ink/15 bg-ink/15 md:mt-16 md:grid-cols-3">
          {panorama.stats.map((stat) => (
            <div key={stat.id} className="flex flex-col bg-paper py-8 md:px-5 md:py-10 lg:px-8">
              <dt className="flex flex-wrap items-baseline gap-x-2 gap-y-1 font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.025em] text-ink">
                <CountUp value={stat.value} decimals={stat.decimals} className="tabular-nums" />
                <span className="text-[0.48em] leading-none text-ink/65 italic">{stat.unit}</span>
              </dt>
              <dd className="mt-5 max-w-[32ch] text-[0.975rem] leading-[1.65] text-ink/70 md:text-[1rem]">
                {stat.description}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[0.85rem] text-ink/65">
            <span className="font-mono text-[0.65rem] tracking-[0.16em] text-ink/60 uppercase">
              {panorama.sourcePrefix}
            </span>
            <a
              href={site.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-medium text-ink underline decoration-brass decoration-1 underline-offset-4 transition-[text-decoration-thickness] duration-200 hover:decoration-2"
            >
              {panorama.sourceLabel}
              <ArrowUpRight
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </p>
          <p className="font-mono text-[0.65rem] tracking-[0.14em] text-ink/60 uppercase">
            Ano-base 2025 · dados públicos
          </p>
        </div>
      </div>
    </section>
  )
}
