import { forwardRef, type HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

export type MonoProps = HTMLAttributes<HTMLSpanElement>

export const Mono = forwardRef<HTMLSpanElement, MonoProps>(
  ({ className, ...props }, ref) => (
    <span ref={ref} className={cn('font-mono text-[0.92em]', className)} {...props} />
  ),
)
Mono.displayName = 'Mono'

export const metadata = {
  name: 'Mono',
  category: 'typography' as const,
  description: 'Monospaced inline span. JetBrains Mono 400. Use for code snippets, identifiers, version strings.',
  rules: ['Inline only. For block code use a <pre> with .font-mono.'],
}
