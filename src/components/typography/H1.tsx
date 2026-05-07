import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export type H1Props = HTMLAttributes<HTMLHeadingElement>

/**
 * Major section heading. Stolzl Light. Inline `<em>` renders Times New Roman
 * italic 400 in coral at 1.10em (styling in `globals.css`).
 */
export const H1 = forwardRef<HTMLHeadingElement, H1Props>(
  ({ className, children, ...props }, ref) => (
    <h1
      ref={ref}
      className={cn(
        'nza-italic-emphasis font-display font-light text-[var(--text-h1)] leading-[1.08] tracking-[-0.02em]',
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
  description: 'Major section heading. Stolzl Light. Italic <em> renders coral Times New Roman at 1.10em.',
  rules: ['Stolzl Light only.', 'Italic emphasis pattern inherited from foundation rules — Times New Roman, not DM Serif.'],
}
