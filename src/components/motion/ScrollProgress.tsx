import { motion, useScroll, useSpring } from 'motion/react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

/**
 * "O fio da cláusula": linha fixa de 2px no topo que preenche com o progresso
 * da rolagem. Usa Motion (useScroll + useSpring) — sem prefers-reduced-motion,
 * o preenchimento acompanha a rolagem direto, sem mola.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  })
  const reduceMotion = usePrefersReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-brass"
      style={{ scaleX: reduceMotion ? scrollYProgress : smoothProgress }}
    />
  )
}
