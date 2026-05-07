import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export interface ItalicEmphasisProps extends HTMLAttributes<HTMLElement> {
  /** Bump factor over surrounding font-size. Default 1.10. */
  scale?: number
}

/**
 * Explicit wrapper for the italic-on-key-word pattern. Prefer using inline
 * `<em>` inside DisplayHeadline/H1/H2 — those components already trigger the
 * pattern. Use this component only when you need the styling outside a
 * Stolzl headline (rare).
 *
 * Font is set inline (not via Tailwind arbitrary) because Tailwind 4's
 * `font-[var(...)]` is misparsed as the `font` shorthand and dropped.
 */
export const ItalicEmphasis = forwardRef<HTMLElement, ItalicEmphasisProps>(
  ({ scale = 1.10, className, style, children, ...props }, ref) => (
    <em
      ref={ref}
      className={cn('italic font-normal text-coral tracking-[-0.01em]', className)}
      style={{
        fontFamily: '"Times New Roman", "Georgia", serif',
        fontSize: `${scale}em`,
        ...style,
      }}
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
  description: 'Standalone wrapper for the NZA italic-on-key-word pattern. Default 1.10em over surrounding size, Times New Roman italic 400, coral.',
  rules: [
    'Prefer inline <em> inside DisplayHeadline/H1/H2 — they already trigger the pattern.',
    'Only use ItalicEmphasis directly when you need the styling outside a Stolzl headline.',
  ],
}
