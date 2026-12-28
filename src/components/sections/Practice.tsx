import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { practice } from '../../data/content'
import { cn } from '../../utils/cn'
import { SectionHeading } from '../ui/SectionHeading'
import { SectionRule } from '../ui/SectionRule'

const practicePhotos = [
  {
    src: '/image.jpg',
    alt: 'Atuação prática — projeto em destaque 1',
  },
  {
    src: '/imagem-2.jpeg',
    alt: 'Atuação prática — projeto em destaque 2',
  },
]

/**
 * Atuação: lista editorial numerada 01–04. Cada linha é um button acessível
 * (aria-expanded / aria-controls) que expande a descrição em um painel com
 * grid-template-rows animado; no desktop, hover/focus revela o teaser de uma
 * linha à direita e destaca o índice em latão. AOS apenas no cabeçalho.
 */
export function Practice() {
  const [openId, setOpenId] = useState<string | null>(null)
  const baseId = useId()

  return (
    <section
      id="atuacao"
      aria-labelledby="atuacao-title"
      className="relative overflow-x-clip bg-ink"
    >
      <SectionRule />
      <div className="container-site section-space">
        {/* Cabeçalho da secção */}
        <div
          data-aos="fade-up"
          className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10"
        >
          <SectionHeading
            id="atuacao-title"
            eyebrow={practice.eyebrow}
            title={practice.title}
            className="lg:col-span-7"
            titleClassName="max-w-[15ch] break-words"
          />
          <p className="max-w-[46ch] break-words text-[0.95rem] leading-[1.65] text-ivory/65 sm:text-[1rem] md:text-[1.0625rem] md:leading-[1.7] lg:col-span-5 lg:justify-self-end">
            {practice.intro}
          </p>
        </div>

        {/* 2 Novas imagens adicionadas */}
        <div
          data-aos="fade-up"
          className="mt-10 mb-10 grid grid-cols-2 gap-3 sm:mt-12 sm:mb-12 sm:gap-4 md:mt-14 md:mb-14 max-[340px]:grid-cols-1"
        >
          {practicePhotos.map((photo) => (
            <figure
              key={photo.src}
              className="group relative w-full overflow-hidden border border-brass/15 bg-ink-raise"
              style={{ aspectRatio: '16 / 10' }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
              />
            </figure>
          ))}
        </div>

        {/* Lista de áreas de atuação */}
        <ul className="mt-10 border-b border-brass/15 sm:mt-12 md:mt-16">
          {practice.areas.map((area) => {
            const isOpen = openId === area.id
            const triggerId = `${baseId}-trigger-${area.id}`
            const panelId = `${baseId}-panel-${area.id}`

            return (
              <li
                key={area.id}
                className={cn(
                  'practice-item group border-t border-brass/15',
                  isOpen && 'is-open',
                )}
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : area.id)}
                    className="group/row grid w-full grid-cols-[auto_1fr_auto] items-start gap-x-3 gap-y-2 py-6 text-left sm:gap-x-4 sm:py-7 md:grid-cols-12 md:items-center md:gap-x-6 md:py-9"
                  >
                    <span className="pt-1 font-mono text-[0.65rem] tracking-[0.16em] text-brass/70 transition-colors duration-200 group-hover/row:text-brass group-focus-visible/row:text-brass sm:pt-1.5 sm:text-[0.7rem] sm:tracking-[0.18em] md:col-span-1 md:pt-0">
                      {area.index}
                    </span>

                    <span className="min-w-0 break-words font-display text-[1.45rem] leading-[1.08] tracking-[-0.015em] text-ivory sm:text-[1.85rem] md:col-span-6 md:text-[clamp(1.85rem,3.4vw,2.9rem)] md:leading-[1.05]">
                      {area.title}
                    </span>

                    <span className="practice-teaser hidden text-[0.9rem] leading-relaxed text-ivory/60 md:col-span-3 md:block">
                      {area.teaser}
                    </span>

                    <span className="justify-self-end pt-0.5 sm:pt-1 md:col-span-2 md:pt-0">
                      <span
                        className={cn(
                          'grid size-8 place-items-center rounded-full border border-brass/30 text-brass transition-[transform,border-color,background-color,color] duration-300 group-hover/row:border-brass sm:size-10',
                          isOpen && 'rotate-45 border-brass bg-brass text-ink',
                        )}
                      >
                        <Plus
                          className="size-3.5 sm:size-4"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </span>
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  data-open={isOpen}
                  inert={!isOpen}
                  className="collapse-panel"
                >
                  <div>
                    <div className="collapse-inner pb-6 sm:pb-8 md:pb-10">
                      <div className="md:pl-[calc(8.333%+0.15rem)]">
                        <p className="max-w-[64ch] break-words text-[0.92rem] leading-[1.65] text-ivory/70 sm:text-[0.975rem] md:text-[1rem] md:leading-[1.75]">
                          {area.description}
                        </p>
                        <ul
                          aria-label={`Temas de ${area.title}`}
                          className="mt-4 flex flex-wrap gap-x-4 gap-y-2 sm:mt-5 sm:gap-x-6"
                        >
                          {area.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.12em] text-ivory/60 uppercase sm:text-[0.65rem] sm:tracking-[0.14em]"
                            >
                              <span
                                aria-hidden="true"
                                className="size-1 shrink-0 rounded-full bg-brass"
                              />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}