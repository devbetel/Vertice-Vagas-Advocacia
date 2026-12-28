import { useRef } from 'react'
import { motion, useScroll, useTransform, type Variants } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { hero, site } from '../../data/content'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../utils/cn'

const EASE_CLAUSE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.1, staggerChildren: 0.12 },
  },
}

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_CLAUSE },
  },
}

const lineVariants: Variants = {
  hidden: { y: '112%' },
  visible: {
    y: '0%',
    transition: { duration: 0.9, ease: EASE_CLAUSE },
  },
}

/**
 * Hero em 100dvh com entrada orquestrada via Motion (eyebrow → linhas do H1 →
 * subtítulo → CTAs → índice/rodapé, stagger 0.12s, concluída em ~1.4s) e o "§"
 * gigante em contorno de latão com paralaxe sutil (desligada em touch e
 * prefers-reduced-motion).
 */
export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const parallaxEnabled = finePointer && !reduceMotion

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const markY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const markOpacity = useTransform(scrollYProgress, [0, 1], [0.16, 0.07])

  return (
    <section
      id="inicio"
      ref={heroRef}
      aria-labelledby="hero-title"
      className="hero relative flex flex-col overflow-hidden bg-ink pt-[var(--header-height)]"
    >
      <div className="hero-section-mark-wrap" aria-hidden="true">
        <motion.span
          className="hero-section-mark"
          style={parallaxEnabled ? { y: markY, opacity: markOpacity } : undefined}
        >
          §
        </motion.span>
      </div>

      <motion.div
        variants={containerVariants}
        initial={reduceMotion ? false : 'hidden'}
        animate="visible"
        className="relative z-10 flex flex-1 flex-col"
      >
        <div className="container-site flex flex-1 flex-col justify-center py-10 md:py-16 lg:py-20">
          <motion.p
            variants={fadeUpVariants}
            className="eyebrow flex items-center gap-3 text-brass"
          >
            <span aria-hidden="true" className="h-px w-8 bg-brass/60" />
            {hero.eyebrow}
          </motion.p>

          <h1
            id="hero-title"
            className="mt-7 font-display text-[clamp(2.3rem,10.2vw,3.5rem)] leading-[0.98] tracking-[-0.02em] text-ivory md:mt-8 md:text-[clamp(3.5rem,8vw,7.5rem)]"
          >
            <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span variants={lineVariants} className="block text-balance">
                {hero.titleLines[0]}
              </motion.span>
            </span>
            <span className="-mt-[0.04em] -mb-[0.14em] block overflow-hidden pr-[0.08em] pb-[0.14em]">
              <motion.span
                variants={lineVariants}
                className="block text-balance text-ivory/[0.72] italic"
              >
                {hero.titleLines[1]}
              </motion.span>
            </span>
          </h1>

          <motion.p
            variants={fadeUpVariants}
            className="mt-7 max-w-[42ch] text-[1.0625rem] leading-[1.65] text-ivory/70 md:mt-8 md:text-[1.1875rem]"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            variants={fadeUpVariants}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5 md:mt-11"
          >
            <a href={hero.primaryCta.href} className="btn-solid group">
              {hero.primaryCta.label}
              <span className="arrow-chip" aria-hidden="true">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
            <a href={hero.secondaryCta.href} className="ghost-link">
              {hero.secondaryCta.label}
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <motion.div variants={fadeUpVariants} className="container-site">
          <div className="flex flex-col gap-4 border-t border-brass/15 py-5 md:flex-row md:items-center md:justify-between md:gap-8">
            <ul
              aria-label="Áreas de atuação"
              className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.65rem] tracking-[0.14em] text-ivory/65 uppercase"
            >
              {hero.areas.map((area, index) => (
                <li key={area.index} className="flex items-baseline gap-1.5">
                  <span className="text-brass">{area.index}</span>
                  <span>{area.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'ml-3.5 text-brass/50',
                      index === hero.areas.length - 1 && 'hidden',
                    )}
                  >
                    ·
                  </span>
                </li>
              ))}
            </ul>
            <p className="shrink-0 font-mono text-[0.65rem] tracking-[0.14em] text-ivory/65 uppercase">
              {site.oabHero}
            </p>
          </div>
          <p className="max-w-[70ch] pb-6 text-[0.78rem] leading-relaxed text-ivory/65">
            {site.notice}
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
