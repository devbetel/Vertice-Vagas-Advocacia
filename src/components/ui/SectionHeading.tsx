import { cn } from '../../utils/cn'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  intro?: string
  tone?: 'dark' | 'paper'
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
}

/** Cabeçalho editorial padrão: eyebrow em mono, título em Instrument Serif e intro opcional. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  tone = 'dark',
  align = 'left',
  className,
  titleClassName,
}: SectionHeadingProps) {
  const paper = tone === 'paper'
  const centered = align === 'center'

  return (
    <div className={cn(centered && 'mx-auto max-w-3xl text-center', className)}>
      <p
        className={cn(
          'eyebrow flex items-center gap-3',
          paper ? 'text-ink/65' : 'text-brass',
          centered && 'justify-center',
        )}
      >
        <span aria-hidden="true" className={cn('h-px w-7', paper ? 'bg-ink/40' : 'bg-brass/60')} />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          'mt-5 font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em]',
          paper ? 'text-ink' : 'text-ivory',
          titleClassName,
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            'mt-5 max-w-[56ch] text-[1rem] leading-[1.7] md:text-[1.0625rem]',
            paper ? 'text-ink/65' : 'text-ivory/65',
            centered && 'mx-auto',
          )}
        >
          {intro}
        </p>
      ) : null}
    </div>
  )
}
