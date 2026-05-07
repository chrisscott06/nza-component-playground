import { forwardRef, type SVGProps } from 'react'
import { cn } from '../../lib/utils'

export interface OrbitMarkerProps extends SVGProps<SVGSVGElement> {
  size?: number
  /** Inner dot fill. Defaults to coral. */
  dotColor?: string
  /** Outer ring stroke. Defaults to currentColor at 0.45 opacity. */
  ringColor?: string
}

export const OrbitMarker = forwardRef<SVGSVGElement, OrbitMarkerProps>(
  (
    {
      size = 14,
      dotColor = 'var(--coral)',
      ringColor,
      className,
      ...props
    },
    ref,
  ) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      className={cn('inline-block align-middle', className)}
      {...props}
    >
      <circle
        cx={7}
        cy={7}
        r={6}
        stroke={ringColor ?? 'currentColor'}
        strokeOpacity={ringColor ? undefined : 0.45}
      />
      <circle cx={7} cy={7} r={2} fill={dotColor} />
    </svg>
  ),
)
OrbitMarker.displayName = 'OrbitMarker'

export const metadata = {
  name: 'OrbitMarker',
  category: 'markers' as const,
  description: 'Eyebrow ornament — tiny ring around a coral dot. Sits before page-section eyebrows and active nav labels.',
  rules: ['Pair with Eyebrow, not Body. The dot stays coral; the ring inherits text colour at 0.45 opacity.'],
}
