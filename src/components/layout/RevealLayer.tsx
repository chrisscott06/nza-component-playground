import { forwardRef, type HTMLAttributes } from 'react'
import { motion } from 'motion/react'
import { cn } from '../../lib/utils'

export interface RevealLayerProps extends HTMLAttributes<HTMLDivElement> {
  delay?: number
  /** Distance in px the layer rises from. Default 12. */
  distance?: number
}

/**
 * Wrapper that fades-and-rises its children once on mount. Use for
 * page-section reveals — pair with the foundation easing curve.
 */
export const RevealLayer = forwardRef<HTMLDivElement, RevealLayerProps>(
  ({ delay = 0, distance = 12, className, children, ...props }, ref) => (
    <motion.div
      ref={ref as React.Ref<HTMLDivElement>}
      initial={{ opacity: 0, y: distance }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(className)}
      {...(props as object)}
    >
      {children}
    </motion.div>
  ),
)
RevealLayer.displayName = 'RevealLayer'

export const metadata = {
  name: 'RevealLayer',
  category: 'layout' as const,
  description: 'Fade-and-rise on mount. Uses the foundation ease-out-soft curve and 700ms duration.',
  rules: ['Stack RevealLayers with staggered delays to compose hero sequences.'],
}
