# NZA — Composition rules (Layer 1)

Locked rules that govern how foundation tokens compose into UI. Read this before adding components or examples. Do not change without explicit approval.

## Type tier system

| Tier | Component | Font | Weight | Italic emphasis |
|------|-----------|------|--------|-----------------|
| Display (page-level hero) | `DisplayHeadline` | Stolzl | 300 (Light) | **Times New Roman** italic 400, coral, 1.10em |
| H1 (major section) | `H1` | Stolzl | 300 (Light) | **Times New Roman** italic 400, coral, 1.10em |
| H2 (section subhead) | `H2` | Stolzl | 300 (Light) | **Times New Roman** italic 400, coral, 1.10em |
| H3 (card title) | `H3` | DM Serif Display | 400 | None — regular weight only |
| H4 (subsection) | `H4` | Stolzl | 500 (Medium) | None |
| Body | `Body` | Inter Tight | 400 | Inline `<em>` is plain italic |
| Small | `Small` | Inter Tight | 400 | Inline `<em>` is plain italic |
| Eyebrow | `Eyebrow` | Stolzl | 500 (Medium), small caps, +0.20em tracking | None |
| Mono | `Mono` | JetBrains Mono | 400 | None |

Stolzl, DM Serif Display, and Times New Roman all have distinct roles. Italic emphasis is **Times New Roman** — not DM Serif. DM Serif is reserved for H3 card titles only.

## Critical typography rules

1. **DM Serif Display only ever uses font-weight: 400, regular (never italic).** Never 700, never bold, never semibold. Synthetic bold on DM Serif looks heavy and wrong. If you need more weight, use a larger size, not a heavier weight.
2. **Italic emphasis on Stolzl headlines uses Times New Roman Italic 400 in coral at 1.10em.** This is the *italic-on-key-word pattern* — NZA's typographic signature. Apply the rule directly to `<em>` (use the `.nza-italic-emphasis` class on the parent) so it wins specificity over the parent's font-family. Without that, the browser synthesises sans-serif italic from the inherited Stolzl, which is wrong.
3. **Italic emphasis on small/inline text (Body, Small) uses plain `<em>` (system italic).** Don't apply Times New Roman or DM Serif to small italic emphasis — both overpower at body sizes.
4. **Body text uses Inter Tight 400.** Light (300) is no longer used for body text. Emphasis uses 500 (Medium) or 600 (Semibold).
5. **Card title descriptors use Inter Tight Semibold 600**, not DM Serif. The bolded opener inside a body paragraph is Inter Tight 600, not a serif.

## Composition rules

- **Coral is for moments, never surfaces.** Italic emphasis, the rule lines, accent dots, active-state underlines, primary-button fill (the one CTA per screen). Never as a card or section background, never as a gradient.
- **No gradients in UI chrome.** The NZA logo gradient (orange → pink → purple) is logo-only.
- **No emoji** in any user-facing copy or comments visible to a user.
- **Three lens accents** (data / tools / strategy) are taxonomic only — small dots (6–8px), tag colour, category marker. Never card backgrounds or major chrome.
- **The cream/navy canvas system is binary** at the screen level. Within a screen, cards may invert (e.g. a navy card on a cream screen) but the screen's primary canvas is one or the other.
- **Lucide-style line icons only.** 1.35–2px stroke, 11–18px sizes. No icon font, no fill icons, no decorative unicode.

## Layer discipline

- **Layer 1 (foundation):** locked brand decisions. Never project-specific.
- **Layer 2 (components):** pure, reusable, no project assumptions baked in.
- **Layer 3 (examples):** project-specific, reference compositions, not exported.

When asked to add something, identify which layer it belongs in. If it's project-specific, it goes in `examples/` — even if it's tempting to "just add it to components."
