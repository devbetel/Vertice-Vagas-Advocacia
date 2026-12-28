import { cn } from '../../utils/cn'

type SectionRuleProps = {
  tone?: 'dark' | 'paper'
  className?: string
}

/**
 * "O fio da cláusula" como divisor entre seções: linha fina de latão (ou tinta,
 * sobre o papel) com um pequeno segmento mais forte alinhado ao container.
 */
export function SectionRule({ tone = 'dark', className }: SectionRuleProps) {
  const paper = tone === 'paper'
  return (
    <div
      aria-hidden="true"
      className={cn('relative h-px w-full', paper ? 'bg-ink/15' : 'bg-brass/15', className)}
    >
      <div className="container-site relative h-full">
        <span
          className={cn(
            'absolute top-0 left-[22px] h-px w-10 md:left-12 xl:left-16',
            paper ? 'bg-ink/75' : 'bg-brass/85',
          )}
        />
      </div>
    </div>
  )
}
