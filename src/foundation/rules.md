# NZA — Composition rules (Layer 1)

Locked rules that govern how foundation tokens compose into UI. Read this before adding components or examples. Do not change without explicit approval.

## Type tier system

| Tier | Component | Font | Weight | Italic emphasis |
|------|-----------|------|--------|-----------------|
| Display (page-level hero) | `DisplayHeadline` | Stolzl | 300 (Light) | DM Serif Display 400, coral, 1.15em |
| H1 (major section) | `H1` | Stolzl | 300 (Light) | DM Serif Display 400, coral, 1.15em |
| H2 (section subhead) | `H2` | Stolzl | 300 (Light) | DM Serif Display 400, coral, 1.15em |
| H3 (card title) | `H3` | DM Serif Display | 400 | None — regular weight only |
| H4 (subsection) | `H4` | Stolzl | 500 (Medium) | None |
| Body | `Body` | Inter Tight | 400 | Inline `<em>` is plain italic |
| Small | `Small` | Inter Tight | 400 | Inline `<em>` is plain italic |
| Eyebrow | `Eyebrow` | Stolzl | 500 (Medium), small caps, +0.20em tracking | None |
| Mono | `Mono` | JetBrains Mono | 400 | None |

Both Stolzl and DM Serif Display have roles. Neither is "the default."

## Critical typography rules

1. **DM Serif Display only ever uses font-weight: 400.** Never 700, never bold, never semibold. Synthetic bold on DM Serif looks heavy and wrong. If you need more weight, use a larger size, not a heavier weight.
2. **Italic emphasis on Stolzl headlines uses DM Serif Display Italic 400 in coral, sized 1.10–1.15em.** This is the *italic-on-key-word pattern* — NZA's typographic signature.
3. **Italic emphasis on small/inline text uses plain `<em>` (system italic).** Don't apply DM Serif to small italic emphasis — it overpowers.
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
