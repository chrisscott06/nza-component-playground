import { motion } from 'motion/react'
import { Eyebrow, H3, Body, CoralRule } from '../../components'

/**
 * Layer 3 — NZA website "Co-built platforms" card.
 * Navy surface with a faint coral radial glow drifting under the type. Demonstrates
 * the only sanctioned cream-on-navy + coral-glow combination on the website.
 */
export const CoBuiltCard = () => (
  <article className="relative overflow-hidden rounded-[var(--radius-lg)] bg-ink-navy-2 border border-rule-dark p-6 text-[var(--fg-on-navy-1)] min-h-[220px]">
    <motion.div
      aria-hidden
      className="absolute inset-0"
      animate={{ opacity: [0.55, 0.85, 0.55] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        background:
          'radial-gradient(circle at 75% 30%, var(--coral-glow) 0%, rgba(247,90,85,0.06) 28%, transparent 60%)',
        mixBlendMode: 'screen',
      }}
    />
    <div className="relative z-[1]">
      <Eyebrow variant="onNavy"><CoralRule variant="eyebrow" /> Co-built platforms</Eyebrow>
      <H3 className="mt-3 max-w-[20ch]">Software that earns its place at the table.</H3>
      <Body variant="onNavy" className="mt-3 max-w-[40ch]">
        Where a problem repeats across clients, NZA builds the tool. Each platform
        starts as a deliverable and earns its way into a product.
      </Body>
    </div>
  </article>
)

export const metadata = {
  name: 'Co-built Platforms Card',
  category: 'examples' as const,
  subcategory: 'website',
  description: 'Reference: navy card with the only sanctioned coral radial glow on the NZA website. Used on the Products page.',
  rules: [
    'Coral glow is mix-blend-screen on navy only. Never use on paper — multiply on cream looks dirty.',
    'The glow breathes (4–6s loop) but never strobes — keep duration ≥4s.',
    'Card title is H3 (DM Serif), not H2.',
  ],
}
