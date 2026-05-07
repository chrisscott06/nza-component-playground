/**
 * Layer 1 — TypeScript-typed token exports.
 * Mirror of tokens.css. Use these in TS code where you need the literal value
 * (e.g. style props, runtime calculations). For CSS, prefer the var(--name)
 * form directly so changes here propagate without a rebuild.
 */

export const colors = {
  paper: '#FAF7F0',
  cream: '#F5F1E8',
  ink: '#1A1D20',
  ink2: '#52565C',
  ink3: '#8D9099',
  inkNavy: '#0E1120',
  inkNavy2: '#161A2E',
  coral: '#F75A55',
  coralSoft: 'rgba(247, 90, 85, 0.10)',
  coralGlow: 'rgba(247, 90, 85, 0.18)',
  rule: 'rgba(14, 17, 32, 0.10)',
  ruleSoft: 'rgba(14, 17, 32, 0.06)',
  ruleDark: 'rgba(245, 241, 232, 0.14)',
  ruleDarkSoft: 'rgba(245, 241, 232, 0.08)',
  lensData: '#2F4C6B',
  lensTools: '#7A5DAE',
  lensStrategy: '#3A7D7E',
  lensDataOnNavy: '#8AA0C0',
  lensToolsOnNavy: '#B79DD9',
  lensStrategyOnNavy: '#6EAEA9',
} as const

export const fonts = {
  display: '"Stolzl", system-ui, sans-serif',
  body: '"Inter Tight", system-ui, sans-serif',
  /** Italic emphasis ONLY (the NZA fingerprint). System font on every OS. */
  italic: '"Times New Roman", "Georgia", serif',
  /** H3 card titles ONLY — never italic, never bold. */
  serif: '"DM Serif Display", "Times New Roman", serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
} as const

export const fontSizes = {
  display: 'clamp(2.5rem, 3.6vw, 3.5rem)',
  h1: 'clamp(2rem, 2.6vw, 2.5rem)',
  h2: '1.875rem',
  h3: '1.375rem',
  h4: '1.125rem',
  body: '1rem',
  small: '0.875rem',
  micro: '0.75rem',
} as const

export const spacing = {
  s1: '0.25rem',
  s2: '0.5rem',
  s3: '0.75rem',
  s4: '1rem',
  gutter: '1.5rem',
  s6: '2rem',
  section: '4rem',
  page: '6rem',
} as const

export const radii = {
  sm: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  pill: '999px',
} as const

export const shadows = {
  sm: '0 1px 2px rgba(10, 14, 23, 0.08)',
  md: '0 4px 12px rgba(10, 14, 23, 0.10)',
  lg: '0 16px 40px rgba(10, 14, 23, 0.14)',
  xl: '0 24px 60px rgba(10, 14, 23, 0.20)',
  cardDark: '0 4px 12px rgba(0, 0, 0, 0.35)',
} as const

export const motion = {
  easeOutSoft: 'cubic-bezier(0.16, 1, 0.3, 1)',
  easeInOut: 'cubic-bezier(0.45, 0, 0.55, 1)',
  easeReveal: 'cubic-bezier(0.4, 0, 0.2, 1)',
  durFast: '180ms',
  durBase: '360ms',
  durSlow: '800ms',
} as const

export type Surface = 'paper' | 'navy'

export const tokens = {
  colors,
  fonts,
  fontSizes,
  spacing,
  radii,
  shadows,
  motion,
} as const
