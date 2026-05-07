import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const bodyStyles = cva(
  'font-body font-normal text-[var(--text-body)] leading-[1.55] [&_em]:italic',
  {
    variants: {
      variant: {
        default: 'text-ink-2',
        strong: 'text-ink',
        muted: 'text-ink-3',
        onNavy: 'text-[var(--fg-on-navy-2)]',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export interface BodyProps
  extends HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof bodyStyles> {}

export const Body = forwardRef<HTMLParagraphElement, BodyProps>(
  ({ className, variant, ...props }, ref) => (
    <p ref={ref} className={cn(bodyStyles({ variant }), className)} {...props} />
  ),
)
Body.displayName = 'Body'

export const metadata = {
  name: 'Body',
  category: 'typography' as const,
  variants: ['default', 'strong', 'muted', 'onNavy'],
  description: 'Running body text. Inter Tight 400. Inline <em> is plain italic — DO NOT apply DM Serif at this tier.',
  rules: [
    'Inline <em> is plain italic, never DM Serif. DM Serif at body sizes overpowers.',
    'For card-title descriptors that need a heavier inline opener, use Inter Tight Semibold 600 (use Body className with font-semibold), not a serif.',
  ],
}
