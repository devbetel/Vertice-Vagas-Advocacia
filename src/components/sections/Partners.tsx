import { partners } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { SectionRule } from '../ui/SectionRule'

/**
 * Sócios: três retratos tipográficos 4:5 (monogramas em Instrument Serif sobre
 * tinta, moldura de latão 1px) com AOS fade-up no cabeçalho e nos cartões
 * (delays 0 / 100 / 200ms).
 */
export function Partners() {
  return (
    <section id="socios" aria-labelledby="socios-title" className="relative bg-ink">
      <SectionRule />
      <div className="container-site section-space">
        <div data-aos="fade-up" className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <SectionHeading
            id="socios-title"
            eyebrow={partners.eyebrow}
            title={partners.title}
            className="lg:col-span-6"
          />
          <p className="max-w-[48ch] text-[1rem] leading-[1.7] text-ivory/65 md:text-[1.0625rem] lg:col-span-5 lg:col-start-8 lg:justify-self-end">
            {partners.intro}
          </p>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-12 md:mt-16 md:grid-cols-3 lg:gap-x-8">
          {partners.people.map((person, index) => {
            const firstInitial = person.initials.slice(0, 1)
            const secondInitial = person.initials.slice(1)

            return (
              <li key={person.id} data-aos="fade-up" data-aos-delay={index * 100}>
                <article className="group">
                  <div className="relative aspect-[4/5] overflow-hidden border border-brass/40 bg-ink-raise transition-colors duration-300 group-hover:border-brass/75">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_115%,rgb(198_156_95/0.18),transparent_62%)]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3 left-3 size-4 border-t border-l border-brass/70"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 size-4 border-t border-r border-brass/70"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 left-3 size-4 border-b border-l border-brass/70"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-3 size-4 border-r border-b border-brass/70"
                    />

                    <span
                      aria-hidden="true"
                      className="absolute top-6 left-6 font-mono text-[0.65rem] tracking-[0.18em] text-brass"
                    >
                      {person.index}
                    </span>

                    <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
                      <span className="font-display text-[clamp(5.5rem,10.5vw,8.5rem)] leading-none tracking-[-0.04em] text-ivory transition-transform duration-500 group-hover:-translate-y-1">
                        {firstInitial}
                        <em className="text-brass italic">{secondInitial}</em>
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className="absolute right-6 bottom-5 left-6 flex items-center justify-between font-mono text-[0.58rem] tracking-[0.16em] text-ivory/55 uppercase"
                    >
                      <span>Retrato tipográfico</span>
                      <span>4:5</span>
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-display text-[1.95rem] leading-none tracking-[-0.015em] text-ivory">
                      {person.name}
                    </h3>
                    <p className="mt-2.5 text-[0.9rem] leading-snug text-ivory/70">{person.role}</p>
                    <p className="mt-2 font-mono text-[0.65rem] tracking-[0.14em] text-brass uppercase">
                      {person.oab}
                    </p>
                    <p className="mt-4 text-[0.95rem] leading-[1.7] text-ivory/65">{person.bio}</p>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>

        <p className="mt-12 flex items-start gap-3 border-t border-brass/15 pt-5 font-mono text-[0.65rem] tracking-[0.14em] text-ivory/55 uppercase md:mt-16">
          <span aria-hidden="true" className="mt-[0.45em] h-px w-6 shrink-0 bg-brass/60" />
          {partners.oabNote}
        </p>
      </div>
    </section>
  )
}
