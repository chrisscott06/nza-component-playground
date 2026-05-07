# NZA Component Playground — CLAUDE.md

The unified NZA design system as a code-first, browsable, installable component library. Local dev tool today, publishable as `@nza/design-system` tomorrow. Every NZA project (Simulate, EOC, the website, future products) eventually installs and draws from this.

## Environment

- **Project folder (Chris's Windows machine):** `C:\Users\ChrisScott\Dev\nza-component-playground`
- **GitHub:** `github.com/chrisscott06/nza-component-playground` (created on first push)
- **Stack:** Vite 8 + React 19 + TypeScript 6 + Tailwind 4 + Motion + Leva + tsup + class-variance-authority + clsx + prism-react-renderer + clipboard-copy
- **Dev server:** `npm run dev` → http://localhost:5175 (port locked via `strictPort`)
- **App build (playground UI):** `npm run build:app` → `dist-app/` (local preview only)
- **Package build (publishable):** `npm run build:pkg` → `dist/` (ESM + CJS + .d.ts; what `@nza/design-system` will publish)
- **Combined:** `npm run build` runs both
- **Hosting target:** Local only for now. Publication to private npm scope is a future step — do not run `npm publish` without explicit approval.

## The 3-layer rule (foundational principle — read this first)

Every change must respect the layer architecture:

- **Layer 1 — Foundation (`src/foundation/`)**: locked brand decisions only. Tokens, fonts, rules. Inherited everywhere. Never project-specific.
- **Layer 2 — Components (`src/components/`)**: pure, reusable, no project assumptions baked in. Public API. Bundled into the package.
- **Layer 3 — Examples (`src/examples/`)**: project-specific reference compositions. Documented in the gallery for browsability, **explicitly not exported** when published. Consumers consult; they do not reuse.

When asked to add something, identify which layer it belongs in. If it's project-specific, it goes in `examples/` — even if it's tempting to "just add it to components." If it's a brand decision (a new token, a new font), it goes in `foundation/` and needs explicit approval.

## Adding new components (Layer 2)

1. New component = new file under the appropriate Layer 2 category folder (e.g. `src/components/buttons/MyButton.tsx`).
2. Default to `forwardRef` + `cva` for variant-driven styling. See `src/components/buttons/Button.tsx` for the canonical pattern.
3. Export both the component (named export) and a `metadata` object:
   ```ts
   export const metadata = {
     name: 'MyButton',
     category: 'buttons' as const,
     variants: ['primary', 'secondary'],
     description: 'One-line description.',
     rules: ['Why and when to use it.'],
   }
   ```
   The `as const` on `category` is required — without it, TypeScript widens to `string` and the registry rejects it.
4. Add the named export and its types to `src/components/index.ts` so it ships in the package's public API.
5. Register the component in `src/playground/lib/componentRegistry.tsx` (one import block + one entry in the `components` array, with a Preview demo).
6. All variants must be exposed via TypeScript prop types (not duplicated as separate components).
7. Component must render correctly against both paper and navy backgrounds — verify via the per-card surface toggle.
8. Component cannot directly import anything from `examples/` — only foundation and other components.

## Adding new examples (Layer 3)

1. New example = new file under `src/examples/<project>/`.
2. Imports only from `src/components/` and `src/foundation/`. Never imports from another example.
3. Export both the component and a `metadata` object:
   ```ts
   export const metadata = {
     name: 'Home Hero',
     category: 'examples' as const,
     subcategory: 'website',
     description: 'Reference: NZA website hero composition.',
     rules: ['Notes on how the composition stacks together.'],
   }
   ```
4. Documented in the gallery as a *reference composition*, not a reusable component.
5. Examples are intentionally NOT included in the published package (`tsup.config.ts` only takes `src/index.ts` and `src/foundation/index.ts` as entries).

## Standing rules

- **Foundation tokens are sacrosanct.** Never modify `src/foundation/tokens.css` or `tokens.ts` without explicit instruction. The tokens are inherited from Claude Design's locked spec. Additions or refinements need explicit approval.
- **DM Serif Display only ever uses font-weight 400, regular (never italic).** Never bold. If you need more weight, use larger size. DM Serif is reserved for H3 card titles only.
- **Italic emphasis is the NZA fingerprint.** Inline `<em>` inside `DisplayHeadline`, `H1`, `H2` renders as **Times New Roman italic 400** in coral at 1.10em. NEVER DM Serif Display for italic emphasis — if a brief says "DM Serif Italic" treat it as outdated. The styling lives in `globals.css` under `.nza-italic-emphasis em` with high enough specificity to win over the parent's Stolzl font-family. Don't try to express the rule via Tailwind arbitrary `font-[var(...)]` — it gets misparsed as the `font` shorthand and dropped. Never apply Times New Roman or DM Serif to small italic emphasis (Body, Small) — both overpower at body sizes; small `<em>` is plain italic.
- **Coral is for moments, never surfaces.** Italic emphasis, rule lines, accent dots, primary-button fill (one CTA per screen). Never a card or section background, never a gradient.
- **No emoji** in any user-facing copy or comments visible to a user.
- **No first-person "we"** in sample copy.
- **Lucide-style line icons only.** 1.35–2px stroke, 11–18px sizes.
- **TypeScript strict mode.** No `any`. Casts at HTML/motion boundaries are acceptable; widening or `as any` is not.

## Verification before commit

1. TypeScript compiles cleanly (`npm run build:app`).
2. Package bundles cleanly (`npm run build:pkg`).
3. Component renders without console errors against both paper and navy.
4. Variant changes work via the playground UI's variant pills.
5. Source code shown in the playground matches what's running.
6. Component appears in the gallery and is filterable.

## Three-strikes-then-escalate

If a component can't be built after three attempts, document the blocker and move on. Don't burn cycles forcing something that isn't working.

## Engines as single source of truth

- `src/playground/lib/componentRegistry.tsx` is the only place new components/examples are wired into the gallery.
- `src/components/index.ts` is the public API surface for the published package.
- `src/foundation/tokens.ts` mirrors `src/foundation/tokens.css` — keep them in sync.

## Process rules (Co-Work)

- **Stay on `main`.** No long-lived branches.
- **Commit and push after each verified component.** One component or one example = one commit, one push.
- **Never force-push, never `git reset --hard`** without Chris's explicit approval.
- **Never run `npm install` from a Linux VM and push the lockfile.** This repo is Windows-native. New dependency = edit `package.json`, then ask Chris to `npm install` locally and commit the lockfile.
- **Never run `npm publish` without explicit approval.** Publication to npm is a versioned, irreversible action.

## Folder map

```
src/
  index.ts                           Package entry — exports * from components + foundation
  main.tsx                           Playground app entry
  styles/globals.css                 Tailwind + foundation imports + playground chrome
  foundation/                        LAYER 1 — locked brand tokens (published)
    tokens.css                         Canonical CSS variables
    tokens.ts                          TypeScript-typed token mirror
    fonts.css                          @font-face Stolzl + Google Fonts import
    reset.css                          Minimal reset
    rules.md                           Composition rules
    fonts/*.otf                        Stolzl font files
    index.ts                           Public foundation exports
  components/                        LAYER 2 — reusable components (published)
    typography/                        DisplayHeadline, H1–H4, Body, Small, Eyebrow, Mono, ItalicEmphasis
    markers/                           CoralRule, LensDot, OrbitMarker
    layout/                            Screen, Frame, TwoColumn, ThreeColumnGrid, RevealLayer
    buttons/                           Button (variant=primary|secondary|tertiary), CloseButton
    navigation/                        NavLink, NavShell
    cards/                             InformationCard, CapabilityCard, ProductCard
    index.ts                           Public component exports — the package surface
  examples/                          LAYER 3 — reference compositions (NOT published)
    website/                           HomeHero, ApproachGrid, CoBuiltCard
  playground/                        Gallery UI (NOT published)
    App.tsx                            Shell: header, search, filters, grid, foundation panel
    shell/                             ComponentCard, CodeBlock, CopyButton, SearchBar, CategoryNav, FoundationPanel
    lib/                               types.ts, componentRegistry.tsx
  lib/utils.ts                       cn() helper
```
