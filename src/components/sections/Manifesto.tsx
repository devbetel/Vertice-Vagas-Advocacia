import { manifesto } from '../../data/content'
import { ScrollWordReveal } from '../motion/ScrollWordReveal'
import { SectionRule } from '../ui/SectionRule'

/**
 * Manifesto: seção alta (~220vh no desktop) com texto sticky revelado palavra
 * por palavra conforme a rolagem. No mobile o bloco é fluido, sem 220vh.
 */
export function Manifesto() {
  return (
    <section id="manifesto" aria-labelledby="manifesto-heading" className="relative bg-ink">
      <SectionRule />
      <div className="container-site">
        <ScrollWordReveal
          segments={manifesto.segments}
          before={
            <h2
              id="manifesto-heading"
              className="eyebrow mb-8 flex items-center gap-3 text-brass md:mb-12"
            >
              <span aria-hidden="true" className="h-px w-7 bg-brass/60" />
              {manifesto.eyebrow}
            </h2>
          }
          after={
            <ul className="mt-10 grid gap-x-10 gap-y-3 border-t border-brass/15 pt-6 text-[0.95rem] leading-relaxed text-ivory/70 md:mt-14 md:grid-cols-3 md:pt-7 md:text-[1rem]">
              {manifesto.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-[0.72em] h-px w-4 shrink-0 bg-brass" />
                  {bullet}
                </li>
              ))}
            </ul>
          }
        />
      </div>
    </section>
  )
}
