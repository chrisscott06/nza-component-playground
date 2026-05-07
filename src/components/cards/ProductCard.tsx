import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const productCardStyles = cva(
  'rounded-[var(--radius-lg)] p-6 border transition-all',
  {
    variants: {
      variant: {
        paper: 'bg-cream border-rule text-ink hover:shadow-[var(--shadow-md)]',
        navy: 'bg-ink-navy-2 border-rule-dark text-[var(--fg-on-navy-1)] hover:shadow-[var(--shadow-card-dark)]',
      },
    },
    defaultVariants: { variant: 'paper' },
  },
)

export interface ProductCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'>,
    VariantProps<typeof productCardStyles> {
  status?: 'live' | 'beta' | 'concept'
  title: React.ReactNode
  tagline: React.ReactNode
  href?: string
}

const statusColor: Record<NonNullable<ProductCardProps['status']>, string> = {
  live: 'bg-[#3EC687]',
  beta: 'bg-coral',
  concept: 'bg-[#8AA0C0]',
}

export const ProductCard = forwardRef<HTMLDivElement, ProductCardProps>(
  ({ className, variant, status, title, tagline, href, ...props }, ref) => {
    const inner = (
      <>
        {status && (
          <div className="flex items-center gap-2 mb-3 font-mono text-[11px] tracking-[0.18em] uppercase opacity-80">
            <span className={cn('inline-block w-1.5 h-1.5 rounded-full', statusColor[status])} />
            {status}
          </div>
        )}
        <div
          className="text-[var(--text-h2)] leading-[1.15] mb-2"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {title}
        </div>
        <div className="text-[var(--text-body)] leading-[1.55] opacity-80">
          {tagline}
        </div>
      </>
    )
    if (href) {
      return (
        <a ref={ref as unknown as React.Ref<HTMLAnchorElement>} href={href} className={cn(productCardStyles({ variant }), 'block', className)} {...(props as object)}>
          {inner}
        </a>
      )
    }
    return (
      <div ref={ref} className={cn(productCardStyles({ variant }), className)} {...props}>
        {inner}
      </div>
    )
  },
)
ProductCard.displayName = 'ProductCard'

export const metadata = {
  name: 'ProductCard',
  category: 'cards' as const,
  variants: ['paper', 'navy'],
  description: 'Product preview card with status pill, title (DM Serif H2), and tagline. Optional href makes the whole card a link.',
  rules: [
    'Status colours are functional, not brand: live = green, beta = coral, concept = navy-blue.',
    'Title at H2 size with DM Serif — same as InformationCard but slightly larger.',
  ],
}
