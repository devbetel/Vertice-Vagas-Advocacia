import { ArrowUpRight } from 'lucide-react'
import { finalCta } from '../../data/content'
import { SectionRule } from '../ui/SectionRule'

/**
 * CTA final: faixa curta em tinta com o fio de latão, a frase-assinatura e o
 * botão "Agendar conversa". AOS fade-up no conteúdo (um único elemento).
 */
export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative bg-ink">
      <SectionRule />
      <div className="relative overflow-hidden">
        <span
          aria-hidden="true"
          className="cta-mark pointer-events-none absolute -right-3 -bottom-24 hidden select-none md:block"
        >
          §
        </span>

        <div
          data-aos="fade-up"
          className="container-site relative flex flex-col gap-10 py-20 md:py-24 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:py-28"
        >
          <div>
            <p className="eyebrow flex items-center gap-3 text-brass">
              <span aria-hidden="true" className="h-px w-7 bg-brass/60" />
              Próximo passo
            </p>
            <h2
              id="cta-title"
              className="mt-5 max-w-[15ch] font-display text-[clamp(2.5rem,5.4vw,4.9rem)] leading-[0.99] tracking-[-0.02em] text-ivory"
            >
              Antes do próximo contrato, <em className="text-brass italic">uma conversa.</em>
            </h2>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-4 lg:items-end lg:pb-1.5">
            <a href="#contato" className="btn-solid group">
              {finalCta.buttonLabel}
              <span className="arrow-chip" aria-hidden="true">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
            <p className="max-w-[36ch] text-[0.82rem] leading-relaxed text-ivory/60">
              {finalCta.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
