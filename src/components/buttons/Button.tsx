import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonStyles = cva(
  'inline-flex items-center gap-2 px-4 py-2.5 font-display font-medium text-[11px] uppercase tracking-[0.22em] rounded-sm transition-all duration-180 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral',
  {
    variants: {
      variant: {
        primary:
          'bg-coral text-paper hover:opacity-92 hover:-translate-y-px active:translate-y-0',
        secondary:
          'bg-transparent text-ink border border-rule hover:bg-cream hover:border-ink/40',
        tertiary:
          'bg-transparent text-coral border border-coral hover:bg-coral-soft',
      },
      size: {
        sm: 'px-3 py-1.5 text-[10px] tracking-[0.2em]',
        base: 'px-4 py-2.5 text-[11px] tracking-[0.22em]',
      },
    },
    defaultVariants: { variant: 'primary', size: 'base' },
  },
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonStyles({ variant, size }), className)}
      {...props}
    />
  ),
)
Button.displayName = 'Button'

export const metadata = {
  name: 'Button',
  category: 'buttons' as const,
  variants: ['primary', 'secondary', 'tertiary'],
  description: 'Action button. Stolzl Medium small caps. Coral primary is reserved for one CTA per screen.',
  rules: [
    'Coral primary = one per screen. Use secondary or tertiary for everything else.',
    'No icon-only buttons in this primitive — pair an icon with a label using the gap-2 slot.',
  ],
}
