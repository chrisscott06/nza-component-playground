import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export interface ThreeColumnGridProps extends HTMLAttributes<HTMLDivElement> {
  gap?: 'tight' | 'base' | 'loose'
}

const gapMap = { tight: 'gap-4', base: 'gap-6', loose: 'gap-10' } as const

export const ThreeColumnGrid = forwardRef<HTMLDivElement, ThreeColumnGridProps>(
  ({ gap = 'base', className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3', gapMap[gap], className)}
      {...props}
    />
  ),
)
ThreeColumnGrid.displayName = 'ThreeColumnGrid'

export const metadata = {
  name: 'ThreeColumnGrid',
  category: 'layout' as const,
  description: 'Responsive 3-column grid. 1 → 2 → 3 columns at sm/md breakpoints.',
}
