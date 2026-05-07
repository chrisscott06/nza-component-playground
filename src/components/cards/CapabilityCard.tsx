import { forwardRef, useState, type HTMLAttributes } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const capabilityCardStyles = cva(
  'group cursor-pointer rounded-[var(--radius-lg)] p-6 border transition-colors text-left',
  {
    variants: {
      variant: {
        paper: 'bg-cream border-rule text-ink hover:border-ink/20',
        navy: 'bg-ink-navy-2 border-rule-dark text-[var(--fg-on-navy-1)] hover:border-[var(--fg-on-navy-3)]/40',
      },
    },
    defaultVariants: { variant: 'paper' },
  },
)

export interface CapabilityCardProps
  extends Omit<HTMLAttributes<HTMLButtonElement>, 'title'>,
    VariantProps<typeof capabilityCardStyles> {
  index: string
  title: React.ReactNode
  summary: React.ReactNode
  detail?: React.ReactNode
  defaultOpen?: boolean
}

export const CapabilityCard = forwardRef<HTMLButtonElement, CapabilityCardProps>(
  (
    {
      className,
      variant,
      index,
      title,
      summary,
      detail,
      defaultOpen = false,
      onClick,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = useState(defaultOpen)
    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        layout
        type="button"
        onClick={(e) => {
          setOpen((o) => !o)
          onClick?.(e)
        }}
        className={cn(capabilityCardStyles({ variant }), className)}
        aria-expanded={open}
        {...(props as object)}
      >
        <motion.div layout="position" className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-coral mb-2">
              {index}
            </div>
            <div
              className="text-[var(--text-h3)] leading-[1.2]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {title}
            </div>
          </div>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            className="text-coral text-[22px] leading-none font-mono select-none"
            aria-hidden
          >
            +
          </motion.span>
        </motion.div>
        <motion.div layout="position" className="mt-3 text-[var(--text-body)] leading-[1.55] opacity-80">
          {summary}
        </motion.div>
        <AnimatePresence initial={false}>
          {open && detail && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-current/10 text-[var(--text-small)] leading-[1.55] opacity-90">
                {detail}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    )
  },
)
CapabilityCard.displayName = 'CapabilityCard'

export const metadata = {
  name: 'CapabilityCard',
  category: 'cards' as const,
  variants: ['paper', 'navy'],
  description: 'Click-to-expand card with index, title (DM Serif), summary, and optional detail. Used on Approach pages.',
  rules: [
    'Index is mono coral, used as taxonomic marker (e.g. "01 / Decode").',
    'Title is DM Serif Display 400 — no italic emphasis at this tier.',
    'Plus icon rotates 45° on open; do not change to chevron.',
  ],
}
