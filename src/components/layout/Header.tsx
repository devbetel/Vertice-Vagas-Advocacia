import { useCallback, useEffect, useRef, useState, type MouseEvent, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems, site } from '../../data/content'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useScrolled } from '../../hooks/useScrolled'
import { cn } from '../../utils/cn'
import { Logo } from '../ui/Logo'

/**
 * Header fixo de 72px: transparente sobre o hero e, depois de 24px de rolagem,
 * ganha fundo tinta 80% + blur + borda inferior de latão.
 * No mobile, o botão hambúrguer abre um diálogo em portal com foco preso,
 * Esc, trava de rolagem e fechamento ao clicar em qualquer link.
 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled(24)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useEffect(() => {
    if (!menuOpen) return
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }
    desktopQuery.addEventListener('change', onChange)
    return () => desktopQuery.removeEventListener('change', onChange)
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
          solid
            ? 'border-brass/15 bg-ink/80 backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="container-site flex h-[72px] items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="nav-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <a href="#contato" className="btn-outline btn-sm">
                Agendar conversa
              </a>
            </div>
            <button
              ref={triggerRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-11 place-items-center rounded-full border border-brass/40 text-ivory transition-colors duration-200 hover:border-brass hover:text-brass active:scale-[0.97] lg:hidden"
            >
              {menuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? <MobileMenu onClose={closeMenu} returnFocusRef={triggerRef} /> : null}
    </>
  )
}

type MobileMenuProps = {
  onClose: () => void
  returnFocusRef: RefObject<HTMLElement | null>
}

function MobileMenu({ onClose, returnFocusRef }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const reduceMotion = usePrefersReducedMotion()

  useFocusTrap(panelRef, true, onClose, returnFocusRef)
  useLockBodyScroll(true)

  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    onClose()
    window.requestAnimationFrame(() => {
      const target = document.getElementById(href.slice(1))
      target?.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
      window.history.replaceState(null, '', href)
    })
  }

  return createPortal(
    <div
      ref={panelRef}
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
      className="menu-overlay fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-ink text-ivory outline-none"
    >
      <div className="container-site flex h-[72px] shrink-0 items-center justify-between border-b border-brass/15">
        <Logo onClick={(event) => handleNavigate(event, '#inicio')} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar menu"
          data-autofocus
          className="grid size-11 place-items-center rounded-full border border-brass/40 text-ivory transition-colors duration-200 hover:border-brass hover:text-brass active:scale-[0.97]"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="menu-content container-site flex flex-1 flex-col pt-7 pb-10">
        <nav aria-label="Navegação móvel">
          <ul className="border-y border-brass/15">
            {navItems.map((item, index) => (
              <li key={item.href} className="border-b border-brass/15 last:border-b-0">
                <a
                  href={item.href}
                  onClick={(event) => handleNavigate(event, item.href)}
                  className="group flex items-baseline gap-4 py-4"
                >
                  <span className="font-mono text-[0.65rem] tracking-[0.18em] text-brass">
                    0{index + 1}
                  </span>
                  <span className="font-display text-[2.1rem] leading-none text-ivory transition-colors duration-200 group-hover:text-brass group-active:text-brass">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contato"
          onClick={(event) => handleNavigate(event, '#contato')}
          className="btn-solid mt-8 self-start"
        >
          Agendar conversa
          <span className="arrow-chip" aria-hidden="true">
            <ArrowUpRight className="size-4" />
          </span>
        </a>

        <div className="mt-auto space-y-1.5 pt-10 text-[0.9rem] text-ivory/65">
          <p>
            <a href={`mailto:${site.email}`} className="link-underline text-ivory/80">
              {site.email}
            </a>
          </p>
          <p>
            {site.phone} · {site.oabHero}
          </p>
          <p className="max-w-[38ch] pt-2 text-[0.78rem] leading-relaxed">{site.notice}</p>
        </div>
      </div>
    </div>,
    document.body,
  )
}
