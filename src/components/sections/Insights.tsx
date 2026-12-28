import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { insights, type Insight } from '../../data/content'
import { Modal } from '../ui/Modal'
import { SectionHeading } from '../ui/SectionHeading'
import { SectionRule } from '../ui/SectionRule'

/**
 * Leituras: três cartões editoriais ilustrativos. "Ler (exemplo)" abre um
 * modal acessível (portal, foco preso, Esc, retorno de foco ao botão) com um
 * texto fictício e o aviso de conteúdo ilustrativo. AOS com stagger 0/100/200.
 */
export function Insights() {
  const [selected, setSelected] = useState<Insight | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const openArticle = (article: Insight, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setSelected(article)
  }

  return (
    <section id="leituras" aria-labelledby="leituras-title" className="relative bg-ink">
      <SectionRule />
      <div className="container-site section-space">
        <div data-aos="fade-up" className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <SectionHeading
            id="leituras-title"
            eyebrow={insights.eyebrow}
            title={insights.title}
            className="lg:col-span-7"
            titleClassName="max-w-[14ch]"
          />
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-[44ch] text-[1rem] leading-[1.7] text-ivory/65 md:text-[1.0625rem]">
              {insights.intro}
            </p>
            <p className="mt-5 inline-flex items-center gap-2.5 border border-brass/25 px-3 py-1.5 font-mono text-[0.62rem] tracking-[0.16em] text-brass uppercase">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-brass" />
              {insights.badge}
            </p>
          </div>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-12 md:mt-16 md:grid-cols-3">
          {insights.articles.map((article, index) => (
            <li key={article.id} data-aos="fade-up" data-aos-delay={index * 100}>
              <article className="flex h-full flex-col border-t border-brass/25 pt-6 transition-colors duration-300 hover:border-brass/60">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[0.65rem] tracking-[0.18em] text-brass uppercase">
                    {article.category}
                  </span>
                  <span className="font-mono text-[0.6rem] tracking-[0.14em] text-ivory/55 uppercase">
                    {article.readingTime}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[1.7rem] leading-[1.1] tracking-[-0.01em] text-ivory lg:text-[1.95rem]">
                  {article.title}
                </h3>
                <p className="mt-4 text-[0.95rem] leading-[1.7] text-ivory/65">{article.summary}</p>

                <div className="mt-auto pt-7">
                  <button
                    type="button"
                    onClick={(event) => openArticle(article, event.currentTarget)}
                    aria-label={`Ler (exemplo): ${article.title}`}
                    aria-haspopup="dialog"
                    className="group inline-flex items-center gap-3 text-[0.9rem] font-medium text-ivory transition-colors duration-200 hover:text-brass"
                  >
                    Ler (exemplo)
                    <span className="arrow-chip text-brass" aria-hidden="true">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        eyebrow={selected ? `${selected.category} · Leitura ilustrativa` : undefined}
        title={selected?.title ?? ''}
        meta={selected ? `${selected.readingTime} · Texto fictício` : undefined}
        footer={
          <>
            <p className="font-mono text-[0.62rem] tracking-[0.14em] text-ivory/55 uppercase">
              Projeto conceitual · conteúdo ilustrativo
            </p>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="btn-outline btn-sm self-start sm:self-auto"
            >
              Fechar leitura
            </button>
          </>
        }
        returnFocusRef={triggerRef}
        size="lg"
      >
        {selected ? (
          <div className="space-y-5">
            {selected.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
            <p className="border-l border-brass/60 pl-4 text-[0.85rem] leading-relaxed text-ivory/60">
              {insights.modalNotice}
            </p>
          </div>
        ) : null}
      </Modal>
    </section>
  )
}
