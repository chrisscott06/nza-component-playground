import {
  Screen,
  Frame,
  ThreeColumnGrid,
  CapabilityCard,
  Eyebrow,
  CoralRule,
  H2,
  RevealLayer,
} from '../../components'

const items = [
  {
    index: '01 / Decode',
    title: 'Read the data',
    summary: 'Ground every recommendation in what the asset is actually doing.',
    detail:
      'Meter records, monitoring exports, fuel bills, occupancy schedules. Consolidated before any conclusion is drawn.',
  },
  {
    index: '02 / Reframe',
    title: 'Find the levers',
    summary: 'Surface the moves that shift the curve fastest.',
    detail:
      'A short list of high-impact actions, ranked on cost-to-avoid-tCO₂e against the operational reality of the site.',
  },
  {
    index: '03 / Accelerate',
    title: 'Build the case',
    summary: 'Translate the levers into commitments the room will actually fund.',
    detail:
      'Capex envelope, payback windows, scenario sensitivity, and the narrative that lets the board sign off.',
  },
] as const

/**
 * Layer 3 — Reference Approach page composition. Three CapabilityCards in a
 * 1→2→3 responsive grid on a paper canvas.
 */
export const ApproachGrid = () => (
  <Screen variant="paper" className="rounded-md">
    <Frame width="base" pad="tight">
      <RevealLayer delay={0}>
        <Eyebrow><CoralRule variant="eyebrow" /> 02 · Approach</Eyebrow>
      </RevealLayer>
      <RevealLayer delay={0.1} className="mt-3">
        <H2 className="max-w-[24ch]">A repeatable method, <em>not</em> a hot take.</H2>
      </RevealLayer>
      <RevealLayer delay={0.2} className="mt-6">
        <ThreeColumnGrid gap="tight">
          {items.map((it) => (
            <CapabilityCard
              key={it.index}
              variant="paper"
              index={it.index}
              title={it.title}
              summary={it.summary}
              detail={it.detail}
            />
          ))}
        </ThreeColumnGrid>
      </RevealLayer>
    </Frame>
  </Screen>
)

export const metadata = {
  name: 'Approach Grid',
  category: 'examples' as const,
  subcategory: 'website',
  description: 'Reference: NZA Approach page — eyebrow + H2 + three CapabilityCards in a responsive grid.',
  rules: [
    'Cards stack on small screens, two columns at sm, three at md+. Don\'t override.',
    'Italic emphasis on the H2 carries the section\'s tone — keep it.',
  ],
}
