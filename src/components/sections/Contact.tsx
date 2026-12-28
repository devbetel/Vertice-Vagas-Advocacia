import { contact, site } from '../../data/content'
import { ContactForm } from '../ui/ContactForm'
import { SectionHeading } from '../ui/SectionHeading'
import { SectionRule } from '../ui/SectionRule'

/**
 * Contato em duas colunas: à esquerda, título e dados fictícios do escritório;
 * à direita, o card com o formulário "Solicite um contato". AOS aplicado apenas
 * nos blocos (coluna de informações e card), nunca nos campos do formulário.
 */
export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="relative bg-ink">
      <SectionRule />
      <div className="container-site section-space">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div data-aos="fade-up" className="lg:col-span-5">
            <SectionHeading
              id="contato-title"
              eyebrow={contact.eyebrow}
              title={contact.title}
              intro={contact.intro}
              titleClassName="max-w-[12ch]"
            />

            <dl className="mt-10 grid gap-x-8 border-t border-brass/15 sm:grid-cols-2">
              <div className="border-b border-brass/15 py-5">
                <dt className="eyebrow text-brass">{contact.labels.address}</dt>
                <dd className="mt-2 text-[0.975rem] leading-relaxed text-ivory/80">
                  {site.addressLine1}
                  <br />
                  {site.addressLine2}
                </dd>
              </div>

              <div className="border-b border-brass/15 py-5">
                <dt className="eyebrow text-brass">{contact.labels.email}</dt>
                <dd className="mt-2 text-[0.975rem] leading-relaxed">
                  <a
                    href={`mailto:${site.email}`}
                    className="link-underline break-all text-ivory/85 hover:text-ivory"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>

              <div className="border-b border-brass/15 py-5">
                <dt className="eyebrow text-brass">{contact.labels.phone}</dt>
                <dd className="mt-2 text-[0.975rem] leading-relaxed">
                  <a
                    href={site.phoneHref}
                    className="link-underline text-ivory/85 hover:text-ivory"
                  >
                    {site.phone}
                  </a>
                </dd>
              </div>

              <div className="border-b border-brass/15 py-5">
                <dt className="eyebrow text-brass">{contact.labels.hours}</dt>
                <dd className="mt-2 text-[0.975rem] leading-relaxed text-ivory/80">
                  {site.hours}
                  <span className="block text-[0.85rem] text-ivory/55">{site.hoursNote}</span>
                </dd>
              </div>

              <div className="border-b border-brass/15 py-5 sm:col-span-2">
                <dt className="eyebrow text-brass">{contact.labels.oab}</dt>
                <dd className="mt-2 text-[0.975rem] leading-relaxed text-ivory/80">
                  {site.oabNote}
                </dd>
              </div>
            </dl>
          </div>

          <div data-aos="fade-up" data-aos-delay="150" className="lg:col-span-7">
            <div className="relative border border-brass/20 bg-ink-raise p-6 md:p-9 lg:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 size-4 border-t border-r border-brass/50"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 size-4 border-b border-l border-brass/50"
              />
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
