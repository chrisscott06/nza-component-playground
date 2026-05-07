import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export interface TwoColumnProps extends HTMLAttributes<HTMLDivElement> {
  /** Ratio of left column to right. Default 'half'. */
  split?: 'half' | 'narrow-left' | 'narrow-right'
  gap?: 'tight' | 'base' | 'loose'
}

const splitMap = {
  half: 'md:grid-cols-2',
  'narrow-left': 'md:grid-cols-[2fr_3fr]',
  'narrow-right': 'md:grid-cols-[3fr_2fr]',
} as const

const gapMap = { tight: 'gap-4', base: 'gap-8', loose: 'gap-16' } as const

export const TwoColumn = forwardRef<HTMLDivElement, TwoColumnProps>(
  ({ split = 'half', gap = 'base', className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('grid grid-cols-1', splitMap[split], gapMap[gap], className)}
      {...props}
    />
  ),
)
TwoColumn.displayName = 'TwoColumn'

export const metadata = {
  name: 'TwoColumn',
  category: 'layout' as const,
  variants: ['half', 'narrow-left', 'narrow-right'],
  description: 'Two-column responsive grid. Stacks on small screens, splits on md+. Gap presets: tight, base, loose.',
}
