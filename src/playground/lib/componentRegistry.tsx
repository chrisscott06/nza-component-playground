import type { ComponentSpec } from './types'
import {
  DisplayHeadline,
  H1,
  H2,
  H3,
  H4,
  Body,
  Small,
  Eyebrow,
  Mono,
  ItalicEmphasis,
  CoralRule,
  LensDot,
  OrbitMarker,
  Screen,
  Frame,
  TwoColumn,
  ThreeColumnGrid,
  RevealLayer,
  Button,
  CloseButton,
  NavLink,
  NavShell,
  InformationCard,
  CapabilityCard,
  ProductCard,
  type ButtonProps,
  type LensDotProps,
  type CoralRuleProps,
  type InformationCardProps,
  type CapabilityCardProps,
  type ProductCardProps,
  type BodyProps,
  type SmallProps,
  type EyebrowProps,
  type ScreenProps,
  type FrameProps,
  type NavShellProps,
} from '../../components'

import displayHeadlineSrc from '../../components/typography/DisplayHeadline.tsx?raw'
import h1Src from '../../components/typography/H1.tsx?raw'
import h2Src from '../../components/typography/H2.tsx?raw'
import h3Src from '../../components/typography/H3.tsx?raw'
import h4Src from '../../components/typography/H4.tsx?raw'
import bodySrc from '../../components/typography/Body.tsx?raw'
import smallSrc from '../../components/typography/Small.tsx?raw'
import eyebrowSrc from '../../components/typography/Eyebrow.tsx?raw'
import monoSrc from '../../components/typography/Mono.tsx?raw'
import italicEmphasisSrc from '../../components/typography/ItalicEmphasis.tsx?raw'

import coralRuleSrc from '../../components/markers/CoralRule.tsx?raw'
import lensDotSrc from '../../components/markers/LensDot.tsx?raw'
import orbitMarkerSrc from '../../components/markers/OrbitMarker.tsx?raw'

import screenSrc from '../../components/layout/Screen.tsx?raw'
import frameSrc from '../../components/layout/Frame.tsx?raw'
import twoColumnSrc from '../../components/layout/TwoColumn.tsx?raw'
import threeColumnGridSrc from '../../components/layout/ThreeColumnGrid.tsx?raw'
import revealLayerSrc from '../../components/layout/RevealLayer.tsx?raw'

import buttonSrc from '../../components/buttons/Button.tsx?raw'
import closeButtonSrc from '../../components/buttons/CloseButton.tsx?raw'

import navLinkSrc from '../../components/navigation/NavLink.tsx?raw'
import navShellSrc from '../../components/navigation/NavShell.tsx?raw'

import informationCardSrc from '../../components/cards/InformationCard.tsx?raw'
import capabilityCardSrc from '../../components/cards/CapabilityCard.tsx?raw'
import productCardSrc from '../../components/cards/ProductCard.tsx?raw'

import { metadata as displayHeadlineMeta } from '../../components/typography/DisplayHeadline'
import { metadata as h1Meta } from '../../components/typography/H1'
import { metadata as h2Meta } from '../../components/typography/H2'
import { metadata as h3Meta } from '../../components/typography/H3'
import { metadata as h4Meta } from '../../components/typography/H4'
import { metadata as bodyMeta } from '../../components/typography/Body'
import { metadata as smallMeta } from '../../components/typography/Small'
import { metadata as eyebrowMeta } from '../../components/typography/Eyebrow'
import { metadata as monoMeta } from '../../components/typography/Mono'
import { metadata as italicEmphasisMeta } from '../../components/typography/ItalicEmphasis'
import { metadata as coralRuleMeta } from '../../components/markers/CoralRule'
import { metadata as lensDotMeta } from '../../components/markers/LensDot'
import { metadata as orbitMarkerMeta } from '../../components/markers/OrbitMarker'
import { metadata as screenMeta } from '../../components/layout/Screen'
import { metadata as frameMeta } from '../../components/layout/Frame'
import { metadata as twoColumnMeta } from '../../components/layout/TwoColumn'
import { metadata as threeColumnGridMeta } from '../../components/layout/ThreeColumnGrid'
import { metadata as revealLayerMeta } from '../../components/layout/RevealLayer'
import { metadata as buttonMeta } from '../../components/buttons/Button'
import { metadata as closeButtonMeta } from '../../components/buttons/CloseButton'
import { metadata as navLinkMeta } from '../../components/navigation/NavLink'
import { metadata as navShellMeta } from '../../components/navigation/NavShell'
import { metadata as informationCardMeta } from '../../components/cards/InformationCard'
import { metadata as capabilityCardMeta } from '../../components/cards/CapabilityCard'
import { metadata as productCardMeta } from '../../components/cards/ProductCard'

// --- Examples (Layer 3) ---
import { HomeHero, metadata as homeHeroMeta } from '../../examples/website/HomeHero'
import homeHeroSrc from '../../examples/website/HomeHero.tsx?raw'
import { ApproachGrid, metadata as approachGridMeta } from '../../examples/website/ApproachGrid'
import approachGridSrc from '../../examples/website/ApproachGrid.tsx?raw'
import { CoBuiltCard, metadata as coBuiltCardMeta } from '../../examples/website/CoBuiltCard'
import coBuiltCardSrc from '../../examples/website/CoBuiltCard.tsx?raw'

const idFromName = (name: string) =>
  name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()

export const components: ComponentSpec[] = [
  {
    ...displayHeadlineMeta,
    id: idFromName(displayHeadlineMeta.name),
    source: displayHeadlineSrc,
    Preview: () => (
      <DisplayHeadline as="h2">
        We <em>decode</em> decarbonisation for the built environment.
      </DisplayHeadline>
    ),
  },
  {
    ...h1Meta,
    id: idFromName(h1Meta.name),
    source: h1Src,
    Preview: () => <H1>The work that <em>actually</em> shifts the curve.</H1>,
  },
  {
    ...h2Meta,
    id: idFromName(h2Meta.name),
    source: h2Src,
    Preview: () => <H2>A clearer view of <em>what's next</em>.</H2>,
  },
  {
    ...h3Meta,
    id: idFromName(h3Meta.name),
    source: h3Src,
    Preview: () => <H3>Strategic decarbonisation across mixed and complex estates.</H3>,
  },
  {
    ...h4Meta,
    id: idFromName(h4Meta.name),
    source: h4Src,
    Preview: () => <H4>Subsection heading</H4>,
  },
  {
    ...bodyMeta,
    id: idFromName(bodyMeta.name),
    source: bodySrc,
    Preview: ({ surface, variant }) => (
      <div className="space-y-2 max-w-md">
        <Body variant={(variant ?? (surface === 'navy' ? 'onNavy' : 'default')) as BodyProps['variant']}>
          NZA decodes complex sustainability work into evidence the room can act on. Italic <em>emphasis</em> here is plain.
        </Body>
      </div>
    ),
  },
  {
    ...smallMeta,
    id: idFromName(smallMeta.name),
    source: smallSrc,
    Preview: ({ surface, variant }) => (
      <Small variant={(variant ?? (surface === 'navy' ? 'onNavy' : 'default')) as SmallProps['variant']}>
        Smaller running text — captions, footnotes, secondary copy.
      </Small>
    ),
  },
  {
    ...eyebrowMeta,
    id: idFromName(eyebrowMeta.name),
    source: eyebrowSrc,
    Preview: ({ surface, variant }) => (
      <Eyebrow variant={(variant ?? (surface === 'navy' ? 'onNavy' : 'default')) as EyebrowProps['variant']}>
        <CoralRule variant="eyebrow" /> 01 · Approach
      </Eyebrow>
    ),
  },
  {
    ...monoMeta,
    id: idFromName(monoMeta.name),
    source: monoSrc,
    Preview: () => (
      <Body>
        Version <Mono>v0.0.1</Mono> · token <Mono>--coral</Mono>
      </Body>
    ),
  },
  {
    ...italicEmphasisMeta,
    id: idFromName(italicEmphasisMeta.name),
    source: italicEmphasisSrc,
    Preview: () => (
      <H2>The pattern <ItalicEmphasis>itself</ItalicEmphasis>, in isolation.</H2>
    ),
  },

  // --- Markers ---
  {
    ...coralRuleMeta,
    id: idFromName(coralRuleMeta.name),
    source: coralRuleSrc,
    Preview: ({ variant }) => (
      <div className="flex flex-col gap-3 items-start">
        <Eyebrow><CoralRule variant={(variant ?? 'eyebrow') as CoralRuleProps['variant']} /> Eyebrow variant</Eyebrow>
        <CoralRule variant="section" />
        <H4>Section variant above the headline</H4>
      </div>
    ),
  },
  {
    ...lensDotMeta,
    id: idFromName(lensDotMeta.name),
    source: lensDotSrc,
    Preview: ({ surface, variant }) => (
      <div className="flex flex-col gap-2 items-start">
        <Body><LensDot variant={(variant ?? 'data') as LensDotProps['variant']} onNavy={surface === 'navy'} /> Data lens</Body>
        <Body><LensDot variant="tools" onNavy={surface === 'navy'} /> Tools lens</Body>
        <Body><LensDot variant="strategy" onNavy={surface === 'navy'} /> Strategy lens</Body>
      </div>
    ),
  },
  {
    ...orbitMarkerMeta,
    id: idFromName(orbitMarkerMeta.name),
    source: orbitMarkerSrc,
    Preview: () => (
      <Eyebrow><OrbitMarker /> 01 · Home</Eyebrow>
    ),
  },

  // --- Layout ---
  {
    ...screenMeta,
    id: idFromName(screenMeta.name),
    source: screenSrc,
    Preview: ({ variant }) => (
      <Screen variant={(variant ?? 'paper') as ScreenProps['variant']} className="rounded-md p-6 min-h-0">
        <Eyebrow variant={variant === 'navy' ? 'onNavy' : 'default'}>Screen — {variant ?? 'paper'}</Eyebrow>
        <H4 className="mt-2">Canvas wrapper</H4>
      </Screen>
    ),
  },
  {
    ...frameMeta,
    id: idFromName(frameMeta.name),
    source: frameSrc,
    Preview: ({ variant }) => (
      <Frame width={(variant ?? 'narrow') as FrameProps['width']} pad="tight" className="border border-rule rounded-md">
        <Body>Frame — {variant ?? 'narrow'} width. Centred max-width with horizontal padding.</Body>
      </Frame>
    ),
  },
  {
    ...twoColumnMeta,
    id: idFromName(twoColumnMeta.name),
    source: twoColumnSrc,
    Preview: () => (
      <TwoColumn split="half" gap="tight" className="w-full">
        <div className="border border-rule rounded-md p-3"><Body>Left</Body></div>
        <div className="border border-rule rounded-md p-3"><Body>Right</Body></div>
      </TwoColumn>
    ),
  },
  {
    ...threeColumnGridMeta,
    id: idFromName(threeColumnGridMeta.name),
    source: threeColumnGridSrc,
    Preview: () => (
      <ThreeColumnGrid gap="tight" className="w-full">
        <div className="border border-rule rounded-md p-3"><Body>One</Body></div>
        <div className="border border-rule rounded-md p-3"><Body>Two</Body></div>
        <div className="border border-rule rounded-md p-3"><Body>Three</Body></div>
      </ThreeColumnGrid>
    ),
  },
  {
    ...revealLayerMeta,
    id: idFromName(revealLayerMeta.name),
    source: revealLayerSrc,
    Preview: () => (
      <div className="flex flex-col gap-2">
        <RevealLayer delay={0}><H4>First in</H4></RevealLayer>
        <RevealLayer delay={0.1}><Body>Second, after a stagger</Body></RevealLayer>
        <RevealLayer delay={0.2}><Small>Third, last</Small></RevealLayer>
      </div>
    ),
  },

  // --- Buttons ---
  {
    ...buttonMeta,
    id: idFromName(buttonMeta.name),
    source: buttonSrc,
    Preview: ({ variant }) => (
      <Button variant={(variant ?? 'primary') as ButtonProps['variant']}>
        Take action
      </Button>
    ),
  },
  {
    ...closeButtonMeta,
    id: idFromName(closeButtonMeta.name),
    source: closeButtonSrc,
    Preview: () => (
      <div className="flex items-center gap-3">
        <CloseButton size={20} />
        <CloseButton size={28} />
        <CloseButton size={36} />
      </div>
    ),
  },

  // --- Navigation ---
  {
    ...navLinkMeta,
    id: idFromName(navLinkMeta.name),
    source: navLinkSrc,
    Preview: ({ surface }) => (
      <div className="flex gap-2">
        <NavLink href="#" onNavy={surface === 'navy'}>Home</NavLink>
        <NavLink href="#" active onNavy={surface === 'navy'}>Approach</NavLink>
        <NavLink href="#" onNavy={surface === 'navy'}>Products</NavLink>
      </div>
    ),
  },
  {
    ...navShellMeta,
    id: idFromName(navShellMeta.name),
    source: navShellSrc,
    Preview: ({ surface, variant }) => (
      <NavShell variant={(variant ?? (surface === 'navy' ? 'navy' : 'paper')) as NavShellProps['variant']}>
        <NavLink href="#" onNavy={surface === 'navy'}>Home</NavLink>
        <NavLink href="#" active onNavy={surface === 'navy'}>Approach</NavLink>
        <NavLink href="#" onNavy={surface === 'navy'}>Products</NavLink>
        <NavLink href="#" onNavy={surface === 'navy'}>Clients</NavLink>
      </NavShell>
    ),
  },

  // --- Cards ---
  {
    ...informationCardMeta,
    id: idFromName(informationCardMeta.name),
    source: informationCardSrc,
    Preview: ({ surface, variant }) => (
      <InformationCard
        variant={(variant ?? (surface === 'navy' ? 'navy' : 'paper')) as InformationCardProps['variant']}
        eyebrow={<Eyebrow variant={surface === 'navy' ? 'onNavy' : 'default'}><CoralRule /> Capability</Eyebrow>}
        title={<>Strategic decarbonisation</>}
        body={<><strong className="font-semibold">Targeted, evidence-led.</strong> The work that actually shifts the curve.</>}
      />
    ),
  },
  {
    ...capabilityCardMeta,
    id: idFromName(capabilityCardMeta.name),
    source: capabilityCardSrc,
    Preview: ({ surface, variant }) => (
      <CapabilityCard
        variant={(variant ?? (surface === 'navy' ? 'navy' : 'paper')) as CapabilityCardProps['variant']}
        index="01 / Decode"
        title="Read the data"
        summary="Ground every recommendation in what the asset is actually doing."
        detail="Meter records, monitoring exports, fuel bills, occupancy schedules. Consolidated into one model before any conclusion is drawn."
      />
    ),
  },
  {
    ...productCardMeta,
    id: idFromName(productCardMeta.name),
    source: productCardSrc,
    Preview: ({ surface, variant }) => (
      <ProductCard
        variant={(variant ?? (surface === 'navy' ? 'navy' : 'paper')) as ProductCardProps['variant']}
        status="beta"
        title="PABLO"
        tagline="A reporting tool for actually-decarbonising teams."
      />
    ),
  },

  // --- Examples (Layer 3) ---
  {
    ...homeHeroMeta,
    id: idFromName(homeHeroMeta.name),
    source: homeHeroSrc,
    Preview: () => <HomeHero />,
  },
  {
    ...approachGridMeta,
    id: idFromName(approachGridMeta.name),
    source: approachGridSrc,
    Preview: () => <ApproachGrid />,
  },
  {
    ...coBuiltCardMeta,
    id: idFromName(coBuiltCardMeta.name),
    source: coBuiltCardSrc,
    Preview: () => <CoBuiltCard />,
  },
]
