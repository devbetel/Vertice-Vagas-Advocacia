import type { CSSProperties } from 'react'
import { method } from '../../data/content'
import { SectionHeading } from '../ui/SectionHeading'
import { SectionRule } from '../ui/SectionRule'

const methodPhotos = [
  {
    src: '/image-3.jpg',
    alt: 'Aplicação prática do método — etapa 1',
  },
  {
    src: '/image-4.jpg',
    alt: 'Aplicação prática do método — etapa 2',
  },
]

/**
 * Método: no desktop, o título fica sticky à esquerda e os quatro cartões
 * empilham à direita com position: sticky (top 96px + i*16px), cada um com um
 * leve scale de profundidade (até 0.98). Empilhamento 100% CSS, sem AOS.
 */
export function Method() {
  const total = method.steps.length

  return (
    <section
      id="metodo"
      aria-labelledby="metodo-title"
      className="relative overflow-x-clip bg-ink"
    >
      <SectionRule />
      <div className="container-site section-space">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Coluna esquerda (sticky apenas no desktop) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[104px] xl:top-[120px]">
              <SectionHeading
                id="metodo-title"
                eyebrow={method.eyebrow}
                title={method.title}
                intro={method.intro}
                titleClassName="max-w-[10ch] text-balance break-words"
              />
              <p className="mt-6 hidden items-center gap-4 font-mono text-[0.62rem] tracking-[0.16em] text-ivory/55 uppercase sm:text-[0.65rem] sm:tracking-[0.18em] lg:mt-8 lg:flex">
                <span aria-hidden="true" className="h-px w-10 shrink-0 bg-brass/50" />
                {method.aside}
              </p>
            </div>
          </div>

          {/* Coluna direita: 2 fotos + cartões do método */}
          <div className="flex flex-col gap-6 sm:gap-8 lg:col-span-7 lg:gap-10 lg:pb-[10vh]">
            {/* 2 Fotos adicionadas da pasta public */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 max-[340px]:grid-cols-1">
              {methodPhotos.map((photo) => (
                <figure
                  key={photo.src}
                  className="group relative w-full overflow-hidden border border-brass/15 bg-ink-raise"
                  style={{ aspectRatio: '4 / 3' }}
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

            <ol className="method-stack flex flex-col gap-5 sm:gap-6 lg:block lg:space-y-0">
              {method.steps.map((step, index) => (
                <li
                  key={step.index}
                  className="method-card relative flex min-h-0 flex-col justify-between gap-6 border border-brass/15 bg-ink-raise p-5 sm:min-h-[15.5rem] sm:gap-8 sm:p-7 md:min-h-[17.5rem] md:p-8 lg:!sticky lg:!top-auto lg:min-h-[19rem] lg:p-10 lg:transform-none"
                  style={
                    {
                      '--stack-index': index,
                      '--stack-scale': 1 - (total - 1 - index) * 0.0067,
                    } as CSSProperties
                  }
                >
                  <article className="flex h-full flex-col justify-between gap-6 sm:gap-8 lg:gap-10">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span className="font-display text-[1.75rem] leading-none text-brass italic sm:text-[2rem] md:text-[2.2rem]">
                        {step.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-brass/20"
                      />
                      <span className="shrink-0 font-mono text-[0.58rem] tracking-[0.14em] text-ivory/55 uppercase sm:text-[0.62rem] sm:tracking-[0.18em]">
                        Etapa {step.index}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h3 className="break-words font-display text-[1.55rem] leading-[1.08] tracking-[-0.015em] text-ivory sm:text-[1.9rem] md:text-[2.3rem] lg:text-[2.75rem] lg:leading-[1.02]">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-[48ch] break-words text-[0.92rem] leading-[1.65] text-ivory/65 sm:mt-4 sm:text-[0.975rem] md:text-[1.02rem] md:leading-[1.7]">
                        {step.description}
                      </p>
                    </div>
                  </article>
                </li>
              ))}

              {/* Espaço extra (apenas desktop) para o último cartão permanecer fixo por mais tempo */}
              <li
                aria-hidden="true"
                className="hidden lg:block lg:h-[24vh] xl:h-[30vh]"
              />
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}