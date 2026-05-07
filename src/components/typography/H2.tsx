import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export type H2Props = HTMLAttributes<HTMLHeadingElement>

export const H2 = forwardRef<HTMLHeadingElement, H2Props>(
  ({ className, children, ...props }, ref) => (
    <h2
      ref={ref}
      className={cn(
        'nza-italic-emphasis font-display font-light text-[var(--text-h2)] leading-[1.15] tracking-[-0.015em]',
        className,
      )}
      {...props}
    >
      {children}
    </h2>
  ),
)
H2.displayName = 'H2'

export const metadata = {
  name: 'H2',
  category: 'typography' as const,
  description: 'Section subhead. Stolzl Light. Italic <em> renders coral Times New Roman at 1.10em.',
  rules: ['Stolzl Light only.', 'Italic emphasis pattern inherited from foundation rules — Times New Roman, not DM Serif.'],
}
