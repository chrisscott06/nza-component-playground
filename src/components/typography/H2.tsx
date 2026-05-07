import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export type H2Props = HTMLAttributes<HTMLHeadingElement>

export const H2 = forwardRef<HTMLHeadingElement, H2Props>(
  ({ className, children, ...props }, ref) => (
    <h2
      ref={ref}
      className={cn(
        'font-display font-light text-[var(--text-h2)] leading-[1.15] tracking-[-0.015em]',
        '[&_em]:font-[var(--font-italic)] [&_em]:italic [&_em]:font-normal',
        '[&_em]:text-coral [&_em]:text-[1.15em] [&_em]:tracking-[-0.01em]',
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
  description: 'Section subhead. Stolzl Light. Italic <em> renders coral DM Serif at 1.15em.',
  rules: ['Stolzl Light only.', 'Italic emphasis pattern inherited from foundation rules.'],
}
