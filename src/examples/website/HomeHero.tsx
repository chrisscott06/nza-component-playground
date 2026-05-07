import {
  Screen,
  Frame,
  RevealLayer,
  Eyebrow,
  OrbitMarker,
  DisplayHeadline,
  Body,
  Button,
  CoralRule,
} from '../../components'

/**
 * Layer 3 — NZA website home page hero composition.
 * Uses Layer 2 components only. Not part of the published package.
 */
export const HomeHero = () => (
  <Screen variant="navy" className="rounded-md overflow-hidden">
    <Frame width="base" pad="base">
      <RevealLayer delay={0}>
        <Eyebrow variant="onNavy">
          <OrbitMarker /> 01 · Home
        </Eyebrow>
      </RevealLayer>
      <RevealLayer delay={0.1} className="mt-4">
        <DisplayHeadline as="h1" className="max-w-[20ch]">
          We <em>decode</em> decarbonisation for the built environment.
        </DisplayHeadline>
      </RevealLayer>
      <RevealLayer delay={0.2} className="mt-4 max-w-[44ch]">
        <CoralRule variant="section" />
        <Body variant="onNavy">
          NZA is a specialist sustainability consultancy turning evidence into the
          work that <em>actually</em> shifts the curve.
        </Body>
      </RevealLayer>
      <RevealLayer delay={0.32} className="mt-6">
        <div className="flex gap-3">
          <Button variant="primary">See the approach</Button>
          <Button variant="secondary" className="!text-[var(--fg-on-navy-1)] !border-[var(--rule-dark)] hover:!bg-[var(--ink-navy-2)]">
            Read the work
          </Button>
        </div>
      </RevealLayer>
    </Frame>
  </Screen>
)

export const metadata = {
  name: 'Home Hero',
  category: 'examples' as const,
  subcategory: 'website',
  description: 'Reference: NZA website home hero. Eyebrow → DisplayHeadline with italic emphasis → coral rule → muted body → primary CTA + secondary.',
  rules: [
    'Stack RevealLayers with 100ms staggered delays — never animate everything at once.',
    'The italic-emphasis pattern lives inside DisplayHeadline\'s <em> — don\'t override it.',
    'On navy, the secondary button needs explicit overrides for cream text + dark-rule border.',
  ],
}
