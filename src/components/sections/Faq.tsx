import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { faq } from '../../data/content'
import { cn } from '../../utils/cn'
import { SectionHeading } from '../ui/SectionHeading'
import { SectionRule } from '../ui/SectionRule'

/**
 * Dúvidas frequentes: acordeão acessível (aria-expanded / aria-controls,
 * painel com role="region", inert quando fechado e grid-template-rows animado).
 * O primeiro item já vem aberto; AOS apenas no cabeçalho e no bloco da lista.
 */
export function Faq() {
  const [openId, setOpenId] = useState<string | null>(faq.items[0].id)
  const baseId = useId()

  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="relative bg-ink">
      <SectionRule />
      <div className="container-site section-space">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div data-aos="fade-up" className="lg:col-span-5">
            <SectionHeading
              id="duvidas-title"
              eyebrow={faq.eyebrow}
              title={faq.title}
              intro={faq.intro}
              titleClassName="max-w-[10ch]"
            />
            <p className="mt-8 flex max-w-[40ch] items-start gap-3 border-t border-brass/15 pt-5 text-[0.85rem] leading-relaxed text-ivory/60">
              <span aria-hidden="true" className="mt-[0.62em] h-px w-5 shrink-0 bg-brass/60" />
              {faq.note}
            </p>
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-7">
            <ul className="border-t border-brass/15">
              {faq.items.map((item) => {
                const isOpen = openId === item.id
                const triggerId = `${baseId}-trigger-${item.id}`
                const panelId = `${baseId}-panel-${item.id}`

                return (
                  <li key={item.id} className="border-b border-brass/15">
                    <h3>
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="group flex w-full items-center justify-between gap-6 py-5 text-left md:py-6"
                      >
                        <span
                          className={cn(
                            'font-display text-[1.35rem] leading-[1.2] tracking-[-0.005em] transition-colors duration-200 md:text-[1.55rem]',
                            isOpen ? 'text-ivory' : 'text-ivory/80 group-hover:text-ivory',
                          )}
                        >
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'grid size-9 shrink-0 place-items-center rounded-full border border-brass/30 text-brass transition-[transform,border-color,background-color,color] duration-300 group-hover:border-brass',
                            isOpen && 'rotate-45 border-brass bg-brass text-ink',
                          )}
                        >
                          <Plus className="size-4" strokeWidth={1.5} />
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
                        <div className="collapse-inner pb-6">
                          <p className="max-w-[62ch] pr-4 text-[0.975rem] leading-[1.75] text-ivory/70 md:pr-10 md:text-[1rem]">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
