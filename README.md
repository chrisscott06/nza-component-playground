# NZA Component Playground · `@nza/design-system`

The unified NZA design system — foundation tokens, fonts, and reusable React components — with a browsable code-first gallery for browsing, comparing variants, and copying source.

## What this is

A 3-layer system:

- **Layer 1 — Foundation:** locked brand tokens (paper, cream, navy, coral, lens accents), four-font type system (Stolzl + Inter Tight + DM Serif Display + JetBrains Mono), spacing/radius/shadow/motion scales. Inherited by every NZA project.
- **Layer 2 — Components:** pure, reusable React primitives (typography, markers, layout, buttons, navigation, cards). Bundled into `@nza/design-system`.
- **Layer 3 — Examples:** reference compositions from real NZA projects (HomeHero, ApproachGrid, CoBuiltCard). Browsable in the gallery; **not** part of the published package.

Foundation + components ship as a publishable npm package. Examples are documentation.

## Run the playground

```bash
npm install
npm run dev
```

Opens at http://localhost:5175 (port locked).

## Build

```bash
npm run build:app   # Vite app build → dist-app/ (local preview only)
npm run build:pkg   # tsup package build → dist/ (publishable @nza/design-system)
npm run build       # both
```

The published package contains only `dist/` (foundation + components, ESM + CJS + .d.ts + raw CSS + Stolzl fonts). Examples and the gallery shell are dev-only.

## Adding a new component

See `CLAUDE.md` for the full pattern. Short version:

1. New file under `src/components/<category>/<Name>.tsx`
2. Default-export the component (use `forwardRef` + `cva` for variants), named-export a `metadata` object with `category: 'cards' as const`
3. Add the export to `src/components/index.ts`
4. Register it in `src/playground/lib/componentRegistry.tsx`

The single source of truth for what's in the system is the registry. Don't hard-code component lists elsewhere.

## Adding a new example

See `CLAUDE.md`. Short version: new file under `src/examples/<project>/`, imports only from foundation + components, registered in the registry the same way.

## Stack

Vite 8 · React 19 · TypeScript 6 strict · Tailwind 4 · Motion · class-variance-authority · clsx · Leva · prism-react-renderer · clipboard-copy · tsup (for the publishable package)

## Folder layout

```
src/
  foundation/                Layer 1 — locked brand tokens (published)
  components/                Layer 2 — reusable components (published)
  examples/website/          Layer 3 — reference compositions (NOT published)
  playground/                Gallery UI (NOT published)
  index.ts                   Package entry
```

## Future: publishing

This is a local dev tool today. When the system stabilises, it'll publish as `@nza/design-system` (private npm scope) and the NZA website, Simulate, EOC, and PABLO will install it as a dependency. Until then, NZA projects can either copy individual components inline or vendor the foundation tokens directly.

The animation primitives sit in a sister project (`nza-animation-playground`, port 5174) — kept separate so its heavy deps (Three.js, GSAP, Lenis) don't bloat the published design system. Effects that prove themselves can be promoted into this package as real components.
