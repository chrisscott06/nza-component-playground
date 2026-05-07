import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export interface ItalicEmphasisProps extends HTMLAttributes<HTMLElement> {
  /** Bump factor over surrounding font-size. Default 1.15. */
  scale?: number
}

/**
 * Explicit wrapper for the italic-on-key-word pattern. Prefer using inline
 * `<em>` inside DisplayHeadline/H1/H2 — those components already trigger the
 * pattern. Use this component only when you need the styling outside a
 * Stolzl headline (rare).
 */
export const ItalicEmphasis = forwardRef<HTMLElement, ItalicEmphasisProps>(
  ({ scale = 1.15, className, style, children, ...props }, ref) => (
    <em
      ref={ref}
      className={cn('font-[var(--font-italic)] not-italic italic font-normal text-coral tracking-[-0.01em]', className)}
      style={{ fontSize: `${scale}em`, ...style }}
      {...props}
    >
      {children}
    </em>
  ),
)
ItalicEmphasis.displayName = 'ItalicEmphasis'

export const metadata = {
  name: 'ItalicEmphasis',
  category: 'typography' as const,
  description: 'Standalone wrapper for the NZA italic-on-key-word pattern. Default 1.15em over surrounding size, DM Serif italic 400, coral.',
  rules: [
    'Prefer inline <em> inside DisplayHeadline/H1/H2 — they already trigger the pattern.',
    'Only use ItalicEmphasis directly when you need the styling outside a Stolzl headline.',
  ],
}
