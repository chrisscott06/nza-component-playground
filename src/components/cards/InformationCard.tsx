import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const cardStyles = cva('rounded-[var(--radius-lg)] p-6 border transition-colors', {
  variants: {
    variant: {
      paper: 'bg-cream border-rule text-ink',
      navy: 'bg-ink-navy-2 border-rule-dark text-[var(--fg-on-navy-1)]',
    },
  },
  defaultVariants: { variant: 'paper' },
})

export interface InformationCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'>,
    VariantProps<typeof cardStyles> {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  body?: React.ReactNode
  footer?: React.ReactNode
}

export const InformationCard = forwardRef<HTMLDivElement, InformationCardProps>(
  ({ className, variant, eyebrow, title, body, footer, children, ...props }, ref) => (
    <article ref={ref} className={cn(cardStyles({ variant }), className)} {...props}>
      {eyebrow && <div className="mb-3">{eyebrow}</div>}
      <div
        className="text-[var(--text-h3)] leading-[1.25] mb-3"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        {title}
      </div>
      {body && <div className="text-[var(--text-body)] leading-[1.55]">{body}</div>}
      {children}
      {footer && <div className="mt-4 pt-4 border-t border-current/10">{footer}</div>}
    </article>
  ),
)
InformationCard.displayName = 'InformationCard'

export const metadata = {
  name: 'InformationCard',
  category: 'cards' as const,
  variants: ['paper', 'navy'],
  description: 'General-purpose card with optional eyebrow, title (DM Serif H3), body, and footer slots.',
  rules: [
    'H3 title uses DM Serif Display 400 — no italic emphasis pattern at this tier.',
    'Card surface is cream on paper, ink-navy-2 on navy. Never coral.',
  ],
}
