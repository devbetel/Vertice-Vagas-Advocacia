import { cn } from '../../utils/cn'

type PhotoPlateProps = {
  src: string
  alt: string
  index: string
  label: string
  caption: string
  width: number
  height: number
  /** Classes de proporção (ex.: "aspect-[4/3] sm:aspect-[16/10]"). */
  aspectClassName?: string
  className?: string
}

/**
 * Placa fotográfica editorial: imagem com tratamento de cor sóbrio (mais
 * colorida no hover), moldura e cantos em latão, índice em mono, selo de
 * imagem ilustrativa e legenda sobre um gradiente de tinta.
 */
export function PhotoPlate({
  src,
  alt,
  index,
  label,
  caption,
  width,
  height,
  aspectClassName,
  className,
}: PhotoPlateProps) {
  return (
    <figure
      className={cn(
        'photo-plate group relative w-full overflow-hidden border border-brass/25 bg-ink-raise transition-colors duration-500 hover:border-brass/60',
        aspectClassName,
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="photo-plate-img absolute inset-0 h-full w-full object-cover"
      />

      <span aria-hidden="true" className="photo-plate-shade pointer-events-none absolute inset-0" />

      <span
        aria-hidden="true"
        className="absolute top-3 left-3 size-4 border-t border-l border-brass/70"
      />
      <span
        aria-hidden="true"
        className="absolute top-3 right-3 size-4 border-t border-r border-brass/70"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-3 size-4 border-b border-l border-brass/70"
      />
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 size-4 border-r border-b border-brass/70"
      />

      <span
        aria-hidden="true"
        className="absolute top-5 left-7 border border-brass/25 bg-ink/55 px-2 py-1 font-mono text-[0.52rem] tracking-[0.16em] text-brass backdrop-blur-sm sm:text-[0.56rem]"
      >
        {index}
      </span>

      <span
        aria-hidden="true"
        className="absolute top-5 right-7 border border-brass/20 bg-ink/55 px-2 py-1 font-mono text-[0.52rem] tracking-[0.16em] text-ivory/70 uppercase backdrop-blur-sm sm:text-[0.56rem]"
      >
        Imagem ilustrativa
      </span>

      <figcaption className="absolute inset-x-5 bottom-4 sm:inset-x-6 sm:bottom-5">
        <span className="flex items-center gap-2 font-mono text-[0.56rem] tracking-[0.18em] text-brass uppercase sm:text-[0.6rem]">
          <span aria-hidden="true" className="h-px w-4 shrink-0 bg-brass/70" />
          {label}
        </span>
        <span className="mt-1.5 block max-w-[28ch] font-display text-[1.15rem] leading-[1.14] tracking-[-0.01em] text-ivory sm:text-[1.35rem]">
          {caption}
        </span>
      </figcaption>
    </figure>
  )
}
