import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export type H1Props = HTMLAttributes<HTMLHeadingElement>

/**
 * Major section heading. Stolzl Light. Inline `<em>` triggers the italic-coral
 * NZA emphasis pattern.
 */
export const H1 = forwardRef<HTMLHeadingElement, H1Props>(
  ({ className, children, ...props }, ref) => (
    <h1
      ref={ref}
      className={cn(
        'font-display font-light text-[var(--text-h1)] leading-[1.08] tracking-[-0.02em]',
        '[&_em]:font-[var(--font-italic)] [&_em]:italic [&_em]:font-normal',
        '[&_em]:text-coral [&_em]:text-[1.15em] [&_em]:tracking-[-0.01em]',
        className,
      )}
      {...props}
    >
      {children}
    </h1>
  ),
)
H1.displayName = 'H1'

export const metadata = {
  name: 'H1',
  category: 'typography' as const,
  description: 'Major section heading. Stolzl Light. Italic <em> renders coral DM Serif at 1.15em.',
  rules: ['Stolzl Light only.', 'Italic emphasis pattern inherited from foundation rules.'],
}
