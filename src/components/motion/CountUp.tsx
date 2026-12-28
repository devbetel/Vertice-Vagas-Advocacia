import { useEffect, useRef, useState } from 'react'

type CountUpProps = {
  value: number
  decimals?: number
  duration?: number
  className?: string
}

function formatPtBr(value: number, decimals: number): string {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

function easeOutExpo(progress: number): number {
  return progress >= 1 ? 1 : 1 - Math.pow(2, -10 * progress)
}

/**
 * Contagem crescente com rAF (easeOutExpo, 1.4s), disparada uma única vez
 * quando o bloco entra na viewport (threshold 0.4).
 * - reduced-motion, sem IntersectionObserver ou sem rAF: mostra o valor final.
 * - Leitores de tela recebem o valor final (o número animado é aria-hidden).
 */
export function CountUp({ value, decimals = 1, duration = 1400, className }: CountUpProps) {
  const finalText = formatPtBr(value, decimals)
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? finalText
      : formatPtBr(0, decimals),
  )

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setDisplay(finalText)
      return
    }

    let frame = 0
    let started = false

    const run = () => {
      const startTime = performance.now()
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration)
        setDisplay(formatPtBr(value * easeOutExpo(progress), decimals))
        if (progress < 1) {
          frame = window.requestAnimationFrame(tick)
        } else {
          setDisplay(finalText)
        }
      }
      frame = window.requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (started) return
        if (entries.some((entry) => entry.isIntersecting)) {
          started = true
          run()
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [decimals, duration, finalText, value])

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{finalText}</span>
    </span>
  )
}
