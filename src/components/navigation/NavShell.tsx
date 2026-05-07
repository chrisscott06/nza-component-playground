import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const navShellStyles = cva(
  'inline-flex items-center gap-1 px-2 py-1 rounded-full border',
  {
    variants: {
      variant: {
        paper: 'bg-paper border-rule',
        navy: 'bg-ink-navy-2 border-rule-dark',
      },
    },
    defaultVariants: { variant: 'paper' },
  },
)

export interface NavShellProps
  extends HTMLAttributes<HTMLElement>,
    VariantProps<typeof navShellStyles> {}

export const NavShell = forwardRef<HTMLElement, NavShellProps>(
  ({ className, variant, ...props }, ref) => (
    <nav ref={ref} className={cn(navShellStyles({ variant }), className)} {...props} />
  ),
)
NavShell.displayName = 'NavShell'

export const metadata = {
  name: 'NavShell',
  category: 'navigation' as const,
  variants: ['paper', 'navy'],
  description: 'Pill container holding a row of NavLinks. Auto-themes for paper or navy surfaces.',
}
