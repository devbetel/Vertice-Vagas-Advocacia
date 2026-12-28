import { ArrowUp } from 'lucide-react'
import { footerContent, footerNav, site } from '../../data/content'
import { Logo } from '../ui/Logo'

/** Rodapé em 4 colunas + linha final com direitos, aviso de projeto conceitual e crédito dos dados. */
export function Footer() {
  return (
    <footer className="relative border-t border-brass/15 bg-ink">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-3">
          <Logo />
          <p className="mt-5 max-w-[30ch] text-[0.95rem] leading-relaxed text-ivory/65">
            {footerContent.tagline}
          </p>
          <a
            href="#inicio"
            className="group mt-7 inline-flex items-center gap-2 text-[0.8rem] text-ivory/65 transition-colors duration-200 hover:text-ivory"
          >
            Voltar ao topo
            <span className="arrow-chip arrow-chip-sm" aria-hidden="true">
              <ArrowUp className="size-3.5" />
            </span>
          </a>
        </div>

        <nav aria-label="Navegação do rodapé" className="lg:col-span-3">
          <h2 className="eyebrow text-brass">{footerContent.navHeading}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
            {footerNav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="link-underline text-[0.92rem] text-ivory/70 hover:text-ivory"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-brass">{footerContent.contactHeading}</h2>
          <address className="mt-5 space-y-3 text-[0.92rem] leading-relaxed text-ivory/70 not-italic">
            <p>
              {site.addressLine1}
              <br />
              {site.addressLine2}
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="link-underline hover:text-ivory">
                {site.email}
              </a>
            </p>
            <p>
              <a href={site.phoneHref} className="link-underline hover:text-ivory">
                {site.phone}
              </a>
            </p>
            <p className="text-ivory/60">
              {site.hours}
              <br />
              {site.hoursNote}
            </p>
          </address>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-brass">{footerContent.registryHeading}</h2>
          <p className="mt-5 font-display text-[1.65rem] leading-none text-ivory">{site.oab}</p>
          <p className="mt-1 font-mono text-[0.65rem] tracking-[0.16em] text-brass uppercase">
            Inscrição fictícia
          </p>
          <p className="mt-4 max-w-[32ch] text-[0.85rem] leading-relaxed text-ivory/60">
            {footerContent.registryNote}
          </p>
        </div>
      </div>

      <div className="border-t border-brass/15">
        <div className="container-site flex flex-col gap-2.5 py-6 text-[0.78rem] leading-relaxed text-ivory/60 md:flex-row md:items-center md:justify-between md:gap-8">
          <p>
            {footerContent.copyright} <span className="text-ivory/70">{site.notice}</span>
          </p>
          <p className="shrink-0 font-mono text-[0.66rem] tracking-[0.12em] text-ivory/60 uppercase">
            {footerContent.credit}
          </p>
        </div>
      </div>
    </footer>
  )
}
