import { useId, useRef, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { cn } from '../../utils/cn'

type ModalProps = {
  open: boolean
  onClose: () => void
  title: string
  eyebrow?: string
  meta?: string
  children: ReactNode
  footer?: ReactNode
  returnFocusRef?: RefObject<HTMLElement | null>
  size?: 'md' | 'lg'
}

/**
 * Diálogo acessível: portal no body (fora de ancestrais com transform do AOS),
 * foco preso no painel, Esc e clique no backdrop fecham, rolagem travada e
 * foco devolvido ao gatilho.
 */
export function Modal({ open, onClose, ...contentProps }: ModalProps) {
  if (!open) return null
  return createPortal(<ModalContent onClose={onClose} {...contentProps} />, document.body)
}

type ModalContentProps = Omit<ModalProps, 'open'>

function ModalContent({
  onClose,
  title,
  eyebrow,
  meta,
  children,
  footer,
  returnFocusRef,
  size = 'md',
}: ModalContentProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()

  useFocusTrap(panelRef, true, onClose, returnFocusRef)
  useLockBodyScroll(true)

  return (
    <div
      className="dialog-overlay fixed inset-0 z-[90] flex items-end justify-center bg-ink/75 p-4 backdrop-blur-[3px] sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          // impede que o mousedown mova o foco para o body antes de fecharmos,
          // para que o foco possa voltar ao gatilho no cleanup do focus trap
          event.preventDefault()
          onClose()
        }
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          'dialog-panel relative max-h-[calc(100dvh-2rem)] w-full overflow-y-auto border border-brass/30 bg-ink-raise p-6 pb-8 text-ivory shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)] outline-none sm:p-9',
          size === 'lg' ? 'max-w-2xl' : 'max-w-lg',
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          data-autofocus
          className="absolute top-4 right-4 grid size-11 place-items-center rounded-full border border-brass/35 text-ivory/80 transition-colors duration-200 hover:border-brass hover:text-brass active:scale-[0.97]"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <div className="pr-14">
          {eyebrow ? (
            <p className="eyebrow flex items-center gap-2.5 text-brass">
              <span aria-hidden="true" className="h-px w-5 bg-brass/60" />
              {eyebrow}
            </p>
          ) : null}
          <h2
            id={titleId}
            className="mt-4 font-display text-[1.85rem] leading-[1.08] tracking-[-0.015em] text-ivory sm:text-[2.3rem]"
          >
            {title}
          </h2>
          {meta ? (
            <p className="mt-3 font-mono text-[0.65rem] tracking-[0.16em] text-ivory/60 uppercase">
              {meta}
            </p>
          ) : null}
        </div>

        <div className="mt-6 text-[0.975rem] leading-[1.75] text-ivory/70">{children}</div>

        {footer ? (
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-brass/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  )
}
