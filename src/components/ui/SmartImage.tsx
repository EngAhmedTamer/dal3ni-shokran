import { useState, type ReactNode } from 'react'
import { photo } from '../../data/images'
import { cn } from '../../utils/format'

interface Props {
  id: string
  alt: string
  width?: number
  height?: number
  className?: string
  imgClassName?: string
  priority?: boolean
  /** Shown inside the elegant placeholder if the photo can't load. */
  fallbackIcon?: ReactNode
  fallbackLabel?: string
  /** Dark placeholder for images that sit under light text (hero, banners). */
  fallbackTone?: 'light' | 'dark'
}

/**
 * Lazy-loaded photo with a champagne shimmer while loading, a soft fade-in,
 * and a branded placeholder if the network blocks the image.
 */
export function SmartImage({ id, alt, width = 900, height, className, imgClassName, priority, fallbackIcon, fallbackLabel, fallbackTone = 'light' }: Props) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading')

  return (
    <div className={cn('relative overflow-hidden bg-ivory', className)}>
      {state === 'loading' && <div className="shimmer-bg absolute inset-0" aria-hidden />}
      {state === 'error' && fallbackTone === 'dark' ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,#8A6A45_0%,#4A2E1F_45%,#24160F_100%)]"
        />
      ) : state === 'error' ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_30%_20%,#FFFDF8_0%,#F2E7D5_55%,#E6D5B8_100%)] text-champagne-deep"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-champagne-deep/40 [&_svg]:h-7 [&_svg]:w-7 [&_svg]:stroke-[1.1]">
            {fallbackIcon ?? <span className="font-display text-3xl italic">D</span>}
          </div>
          {fallbackLabel && (
            <span className="max-w-[80%] text-center font-display text-lg italic leading-tight text-cocoa/70">{fallbackLabel}</span>
          )}
        </div>
      ) : (
        <img
          src={photo(id, width, height)}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          // @ts-expect-error fetchpriority is valid HTML but not yet in React's types everywhere
          fetchpriority={priority ? 'high' : undefined}
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={cn(
            'h-full w-full object-cover transition-[opacity,transform] duration-700 ease-luxe',
            state === 'loaded' ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      )}
    </div>
  )
}
