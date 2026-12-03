import { ICONS, type IconName } from '@/assets/icons'

interface SvgIconProps {
  name: IconName
  className?: string
  /** Set true to render original SVG colors instead of tinting with currentColor */
  colored?: boolean
  alt?: string
}

export function SvgIcon({
  name,
  className = 'h-6 w-6',
  colored = false,
  alt = '',
}: SvgIconProps) {
  const src = ICONS[name]

  if (colored) {
    return (
      <img
        src={src}
        alt={alt}
        aria-hidden={alt === ''}
        className={`inline-block shrink-0 object-contain ${className}`}
      />
    )
  }

  return (
    <span
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt === ''}
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{
        WebkitMaskImage: `url("${src}")`,
        maskImage: `url("${src}")`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
    />
  )
}
