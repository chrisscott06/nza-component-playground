import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/utils'

export interface CloseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: number
}

export const CloseButton = forwardRef<HTMLButtonElement, CloseButtonProps>(
  ({ size = 24, className, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-label="Close"
      className={cn(
        'inline-flex items-center justify-center rounded-full text-ink-2 hover:text-ink hover:bg-rule transition-colors',
        className,
      )}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg width={Math.round(size * 0.5)} height={Math.round(size * 0.5)} viewBox="0 0 16 16" fill="none">
        <path d="M3 3 L13 13 M13 3 L3 13" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      </svg>
    </button>
  ),
)
CloseButton.displayName = 'CloseButton'

export const metadata = {
  name: 'CloseButton',
  category: 'buttons' as const,
  description: 'Icon-only close button. Lucide-style 1.5px line cross. Pairs with overlays, modals, expanded cards.',
  rules: ['Default size 24px; touch targets should still be 40px+ via padding around it.'],
}
