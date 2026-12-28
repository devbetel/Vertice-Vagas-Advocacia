import { useEffect, useMemo, useRef, type ReactNode } from 'react'

type Segment = {
  readonly text: string
  readonly emphasis?: boolean
}

type Word = {
  text: string
  emphasis: boolean
}

type ScrollWordRevealProps = {
  segments: readonly Segment[]
  className?: string
  before?: ReactNode
  after?: ReactNode
}

const BASE_OPACITY = 0.18
const REVEAL_WINDOW = 0.34
const DESKTOP_QUERY = '(min-width: 769px)'

/**
 * Revelação palavra por palavra vinculada à rolagem (sem biblioteca).
 *
 * - Desktop (>= 769px): o texto fica sticky dentro de uma trilha de 220vh e cada
 *   palavra vai de 0.18 a 1 de opacidade conforme o progresso da rolagem.
 * - Mobile: o bloco é fluido (sem 220vh) e revela enquanto cruza a viewport.
 * - Um IntersectionObserver só mantém os listeners de scroll enquanto a seção
 *   está visível; limpeza completa no unmount.
 * - prefers-reduced-motion: estado final direto (sem listeners).
 */
export function ScrollWordReveal({ segments, className, before, after }: ScrollWordRevealProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const paragraphRef = useRef<HTMLParagraphElement>(null)
  const wordRefs = useRef<Array<HTMLElement | null>>([])

  const words = useMemo<Word[]>(() => {
    const result: Word[] = []
    for (const segment of segments) {
      const parts = segment.text.split(/(\s+)/)
      for (const part of parts) {
        if (!part) continue
        if (/^\s+$/.test(part)) {
          const previous = result[result.length - 1]
          if (previous) previous.text += part
        } else {
          result.push({ text: part, emphasis: Boolean(segment.emphasis) })
        }
      }
    }
    const last = result[result.length - 1]
    if (last) last.text = last.text.trimEnd()
    return result
  }, [segments])

  useEffect(() => {
    const track = trackRef.current
    const paragraph = paragraphRef.current
    if (!track || !paragraph) return

    const elements = wordRefs.current
    const total = elements.length
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktopQuery = window.matchMedia(DESKTOP_QUERY)

    const setFinal = () => {
      for (const element of elements) {
        if (element) element.style.opacity = '1'
      }
    }

    if (reducedMotionQuery.matches) {
      setFinal()
      return
    }

    const span = Math.max(0.0001, 1 - REVEAL_WINDOW)
    let frame = 0
    let visible = false
    let attached = false

    const update = () => {
      frame = 0
      if (!visible) return
      const viewportHeight = window.innerHeight || 1

      let progress: number
      if (desktopQuery.matches) {
        const trackRect = track.getBoundingClientRect()
        const scrollable = Math.max(1, trackRect.height - viewportHeight)
        progress = Math.min(1, Math.max(0, -trackRect.top / scrollable))
      } else {
        const rect = paragraph.getBoundingClientRect()
        progress = Math.min(
          1,
          Math.max(0, (viewportHeight * 0.88 - rect.top) / (viewportHeight * 0.56)),
        )
      }

      for (let index = 0; index < total; index += 1) {
        const element = elements[index]
        if (!element) continue
        const start = total > 1 ? (index / (total - 1)) * span : 0
        const local = Math.min(1, Math.max(0, (progress - start) / REVEAL_WINDOW))
        element.style.opacity = (BASE_OPACITY + (1 - BASE_OPACITY) * local).toFixed(3)
      }
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    const attach = () => {
      if (attached) return
      attached = true
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule)
    }

    const detach = () => {
      if (!attached) return
      attached = false
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }

    const handleVisibility = (isVisible: boolean) => {
      visible = isVisible
      if (isVisible) {
        attach()
        schedule()
      } else {
        detach()
      }
    }

    let observer: IntersectionObserver | null = null
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          handleVisibility(entries.some((entry) => entry.isIntersecting))
        },
        { threshold: 0 },
      )
      observer.observe(track)
    } else {
      handleVisibility(true)
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      detach()
      observer?.disconnect()
    }
  }, [])

  return (
    <div ref={trackRef} className="reveal-track relative min-[769px]:h-[220vh]">
      <div className="reveal-sticky flex flex-col justify-center py-20 min-[769px]:sticky min-[769px]:top-0 min-[769px]:h-screen min-[769px]:py-0">
        {before}
        <p
          ref={paragraphRef}
          className={
            className ??
            'font-display text-[clamp(1.9rem,4.4vw,4.25rem)] leading-[1.14] tracking-[-0.015em] text-ivory'
          }
        >
          {words.map((word, index) =>
            word.emphasis ? (
              <em
                key={`${word.text}-${index}`}
                ref={(element) => {
                  wordRefs.current[index] = element
                }}
                className="reveal-word italic"
              >
                {word.text}
              </em>
            ) : (
              <span
                key={`${word.text}-${index}`}
                ref={(element) => {
                  wordRefs.current[index] = element
                }}
                className="reveal-word"
              >
                {word.text}
              </span>
            ),
          )}
        </p>
        {after}
      </div>
    </div>
  )
}
