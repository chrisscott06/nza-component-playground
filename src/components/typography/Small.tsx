import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const smallStyles = cva('font-body font-normal text-[var(--text-small)] leading-[1.5] [&_em]:italic', {
  variants: {
    variant: {
      default: 'text-ink-2',
      muted: 'text-ink-3',
      onNavy: 'text-[var(--fg-on-navy-2)]',
    },
  },
  defaultVariants: { variant: 'default' },
})

export interface SmallProps
  extends HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof smallStyles> {}

export const Small = forwardRef<HTMLParagraphElement, SmallProps>(
  ({ className, variant, ...props }, ref) => (
    <p ref={ref} className={cn(smallStyles({ variant }), className)} {...props} />
  ),
)
Small.displayName = 'Small'

export const metadata = {
  name: 'Small',
  category: 'typography' as const,
  variants: ['default', 'muted', 'onNavy'],
  description: 'Smaller running text. Inter Tight 400 at 14px.',
  rules: ['Inline <em> is plain italic — never DM Serif at this size.'],
}
