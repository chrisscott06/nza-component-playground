import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const eyebrowStyles = cva(
  'font-display font-medium text-[var(--text-micro)] tracking-[0.20em] uppercase inline-flex items-center gap-2',
  {
    variants: {
      variant: {
        default: 'text-ink-2',
        muted: 'text-ink-3',
        coral: 'text-coral',
        onNavy: 'text-[var(--fg-on-navy-3)]',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export interface EyebrowProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof eyebrowStyles> {}

export const Eyebrow = forwardRef<HTMLSpanElement, EyebrowProps>(
  ({ className, variant, ...props }, ref) => (
    <span ref={ref} className={cn(eyebrowStyles({ variant }), className)} {...props} />
  ),
)
Eyebrow.displayName = 'Eyebrow'

export const metadata = {
  name: 'Eyebrow',
  category: 'typography' as const,
  variants: ['default', 'muted', 'coral', 'onNavy'],
  description: 'Section label above headlines. Stolzl Medium 500, small caps, +0.20em tracking.',
  rules: ['Pair with a CoralRule (variant="eyebrow") or OrbitMarker for the standard NZA eyebrow ornament.'],
}
