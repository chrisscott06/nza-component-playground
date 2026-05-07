import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export interface DisplayHeadlineProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2'
}

/**
 * Page-level hero headline. Stolzl Light, tight tracking. Inline `<em>`
 * triggers the NZA italic-on-key-word pattern: DM Serif Display 400 in coral,
 * 1.15em, sized to compensate x-height.
 */
export const DisplayHeadline = forwardRef<HTMLHeadingElement, DisplayHeadlineProps>(
  ({ as: Tag = 'h1', className, children, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        'font-display font-light text-[var(--text-display)] leading-[1.05] tracking-[-0.02em]',
        '[&_em]:font-[var(--font-italic)] [&_em]:italic [&_em]:font-normal',
        '[&_em]:text-coral [&_em]:text-[1.15em] [&_em]:tracking-[-0.01em]',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  ),
)
DisplayHeadline.displayName = 'DisplayHeadline'

export const metadata = {
  name: 'DisplayHeadline',
  category: 'typography' as const,
  description: 'Page-level hero. Stolzl Light. Inline <em> renders DM Serif italic in coral at 1.15em — the NZA italic-on-key-word signature.',
  rules: [
    'Only ever uses Stolzl Light (300). Never bold.',
    'Italic emphasis word inside <em> is DM Serif italic 400 in coral, 1.10–1.15em. Never substitute another font.',
  ],
}
