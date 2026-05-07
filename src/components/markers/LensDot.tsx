import { type HTMLAttributes, forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const lensDotStyles = cva(
  'inline-block w-2 h-2 rounded-full align-middle mr-2',
  {
    variants: {
      variant: {
        data: 'bg-lens-data',
        tools: 'bg-lens-tools',
        strategy: 'bg-lens-strategy',
      },
      onNavy: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { variant: 'data', onNavy: true, class: '!bg-[#8AA0C0]' },
      { variant: 'tools', onNavy: true, class: '!bg-[#B79DD9]' },
      { variant: 'strategy', onNavy: true, class: '!bg-[#6EAEA9]' },
    ],
    defaultVariants: { variant: 'data', onNavy: false },
  },
)

export interface LensDotProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof lensDotStyles> {}

export const LensDot = forwardRef<HTMLSpanElement, LensDotProps>(
  ({ className, variant, onNavy, ...props }, ref) => (
    <span
      ref={ref}
      aria-hidden
      className={cn(lensDotStyles({ variant, onNavy }), className)}
      {...props}
    />
  ),
)
LensDot.displayName = 'LensDot'

export const metadata = {
  name: 'LensDot',
  category: 'markers' as const,
  variants: ['data', 'tools', 'strategy'],
  description: 'Small taxonomic dot, 8px. Marks one of the three NZA lenses. Brightens automatically on navy surfaces via the onNavy prop.',
  rules: ['Lens dots are taxonomic only — never card backgrounds, never major chrome.'],
}
