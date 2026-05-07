import { type HTMLAttributes, forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const coralRuleStyles = cva('bg-coral', {
  variants: {
    variant: {
      eyebrow: 'inline-block w-6 h-px align-middle mr-3',
      section: 'block w-8 h-px my-4',
    },
  },
  defaultVariants: { variant: 'eyebrow' },
})

export interface CoralRuleProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof coralRuleStyles> {}

export const CoralRule = forwardRef<HTMLSpanElement, CoralRuleProps>(
  ({ className, variant, ...props }, ref) => (
    <span ref={ref} aria-hidden className={cn(coralRuleStyles({ variant }), className)} {...props} />
  ),
)
CoralRule.displayName = 'CoralRule'

export const metadata = {
  name: 'CoralRule',
  category: 'markers' as const,
  variants: ['eyebrow', 'section'],
  description: 'Short coral rule used as section marker. Eyebrow variant sits inline before an Eyebrow label; section variant stacks above headlines.',
  rules: ['Coral is for moments — never use a coral surface or coral background. The rule is the moment.'],
}
