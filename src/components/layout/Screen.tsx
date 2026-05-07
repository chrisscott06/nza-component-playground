import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const screenStyles = cva('w-full min-h-full', {
  variants: {
    variant: {
      paper: 'bg-paper text-ink',
      navy: 'bg-ink-navy text-[var(--fg-on-navy-1)]',
    },
  },
  defaultVariants: { variant: 'paper' },
})

export interface ScreenProps
  extends HTMLAttributes<HTMLElement>,
    VariantProps<typeof screenStyles> {}

export const Screen = forwardRef<HTMLElement, ScreenProps>(
  ({ className, variant, ...props }, ref) => (
    <section ref={ref} className={cn(screenStyles({ variant }), className)} {...props} />
  ),
)
Screen.displayName = 'Screen'

export const metadata = {
  name: 'Screen',
  category: 'layout' as const,
  variants: ['paper', 'navy'],
  description: 'Full-bleed canvas wrapper. Choose paper (cream) or navy. Other components automatically pick up correct text colours when nested inside.',
  rules: ['One Screen variant per page section. Do not stack two Screens of the same variant adjacent to each other — use a single Screen with internal Frame.'],
}
