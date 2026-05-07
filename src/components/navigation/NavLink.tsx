import { type AnchorHTMLAttributes, forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const navLinkStyles = cva(
  'relative inline-flex items-center gap-2 font-display font-medium text-[11px] uppercase tracking-[0.18em] py-2 px-3 rounded-sm transition-colors',
  {
    variants: {
      active: {
        true: 'text-coral',
        false: 'text-ink-2 hover:text-ink',
      },
      onNavy: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { onNavy: true, active: false, class: 'text-[var(--fg-on-navy-2)] hover:text-[var(--fg-on-navy-1)]' },
      { onNavy: true, active: true, class: 'text-coral' },
    ],
    defaultVariants: { active: false, onNavy: false },
  },
)

export interface NavLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof navLinkStyles> {}

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ className, active, onNavy, children, ...props }, ref) => (
    <a ref={ref} className={cn(navLinkStyles({ active, onNavy }), className)} {...props}>
      {children}
      {active && (
        <span
          aria-hidden
          className="absolute left-3 right-3 -bottom-0.5 h-px bg-coral"
        />
      )}
    </a>
  ),
)
NavLink.displayName = 'NavLink'

export const metadata = {
  name: 'NavLink',
  category: 'navigation' as const,
  variants: ['default', 'active'],
  description: 'Single nav anchor. Active state colours coral and underlines with a coral hairline.',
  rules: ['Active is exclusive — only one NavLink active at a time inside a NavShell.'],
}
