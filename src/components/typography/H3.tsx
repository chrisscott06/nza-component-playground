import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export type H3Props = HTMLAttributes<HTMLHeadingElement>

/**
 * Card title — DM Serif Display 400. **Never** bold or italic-emphasis here.
 * If you need a heavier card title, use a larger size, not a heavier weight.
 */
export const H3 = forwardRef<HTMLHeadingElement, H3Props>(
  ({ className, style, children, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn('font-normal not-italic text-[var(--text-h3)] leading-[1.25] tracking-[-0.005em]', className)}
      style={{ fontFamily: 'var(--font-serif)', ...style }}
      {...props}
    >
      {children}
    </h3>
  ),
)
H3.displayName = 'H3'

export const metadata = {
  name: 'H3',
  category: 'typography' as const,
  description: 'Card title. DM Serif Display 400. No italic emphasis variant — card titles are presentational only.',
  rules: [
    'DM Serif Display only ever uses font-weight 400. If you want heavier, use a larger size.',
    'No <em> emphasis pattern at this tier. Save the italic-coral for Stolzl headlines.',
  ],
}
