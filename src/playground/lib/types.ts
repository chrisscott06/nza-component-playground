import type { ComponentType } from 'react'
import type { Surface } from '../../foundation'

export type Category =
  | 'foundation'
  | 'typography'
  | 'markers'
  | 'layout'
  | 'buttons'
  | 'navigation'
  | 'cards'
  | 'examples'

export const CATEGORY_LABELS: Record<Category, string> = {
  foundation: 'Foundation',
  typography: 'Typography',
  markers: 'Markers',
  layout: 'Layout',
  buttons: 'Buttons',
  navigation: 'Navigation',
  cards: 'Cards',
  examples: 'Examples',
}

export const CATEGORY_ORDER: Category[] = [
  'foundation',
  'typography',
  'markers',
  'layout',
  'buttons',
  'navigation',
  'cards',
  'examples',
]

export interface ComponentSpec {
  id: string
  name: string
  category: Category
  description?: string
  rules?: string[]
  variants?: string[]
  source: string
  /** Render the component card preview. Receives the active variant + surface. */
  Preview: ComponentType<{ surface: Surface; variant?: string }>
  /** Optional sub-namespace shown in card chrome (e.g. 'website' for examples). */
  subcategory?: string
}
