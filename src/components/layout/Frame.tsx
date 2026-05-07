import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const frameStyles = cva('mx-auto w-full', {
  variants: {
    width: {
      narrow: 'max-w-[42rem]',
      base: 'max-w-[68rem]',
      wide: 'max-w-[92rem]',
    },
    pad: {
      none: '',
      base: 'px-6 py-12 md:px-10 md:py-16',
      tight: 'px-6 py-6',
    },
  },
  defaultVariants: { width: 'base', pad: 'base' },
})

export interface FrameProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof frameStyles> {}

export const Frame = forwardRef<HTMLDivElement, FrameProps>(
  ({ className, width, pad, ...props }, ref) => (
    <div ref={ref} className={cn(frameStyles({ width, pad }), className)} {...props} />
  ),
)
Frame.displayName = 'Frame'

export const metadata = {
  name: 'Frame',
  category: 'layout' as const,
  variants: ['narrow', 'base', 'wide'],
  description: 'Centred max-width container. Sets the readable line length and provides horizontal padding for content sections.',
  rules: ['Sit Frames inside Screens, never the other way around.'],
}
