import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export type H4Props = HTMLAttributes<HTMLHeadingElement>

export const H4 = forwardRef<HTMLHeadingElement, H4Props>(
  ({ className, children, ...props }, ref) => (
    <h4
      ref={ref}
      className={cn(
        'font-display font-medium text-[var(--text-h4)] leading-[1.3] tracking-[0]',
        className,
      )}
      {...props}
    >
      {children}
    </h4>
  ),
)
H4.displayName = 'H4'

export const metadata = {
  name: 'H4',
  category: 'typography' as const,
  description: 'Subsection heading. Stolzl Medium 500.',
  rules: ['No italic emphasis at this tier.'],
}
