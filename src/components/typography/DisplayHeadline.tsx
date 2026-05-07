import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export interface DisplayHeadlineProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2'
}

/**
 * Page-level hero headline. Stolzl Light, tight tracking. Inline `<em>`
 * triggers the NZA italic-on-key-word pattern: Times New Roman italic 400
 * in coral at 1.10em (x-height-compensated). The styling lives in
 * `globals.css` under `.nza-italic-emphasis em` so it wins specificity over
 * the parent's font-family.
 */
export const DisplayHeadline = forwardRef<HTMLHeadingElement, DisplayHeadlineProps>(
  ({ as: Tag = 'h1', className, children, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        'nza-italic-emphasis font-display font-light text-[var(--text-display)] leading-[1.05] tracking-[-0.02em]',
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
  description: 'Page-level hero. Stolzl Light. Inline <em> renders Times New Roman italic in coral at 1.10em — the NZA italic-on-key-word signature.',
  rules: [
    'Only ever uses Stolzl Light (300). Never bold.',
    'Italic emphasis <em> is Times New Roman italic 400 in coral at 1.10em. Never DM Serif Display, never any other serif.',
  ],
}
