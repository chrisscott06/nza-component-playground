import { useState } from 'react'
import type { ComponentSpec } from '../lib/types'
import type { Surface } from '../../foundation'
import { CATEGORY_LABELS } from '../lib/types'
import CodeBlock from './CodeBlock'

interface Props {
  spec: ComponentSpec
  defaultSurface: Surface
}

export default function ComponentCard({ spec, defaultSurface }: Props) {
  const [surface, setSurface] = useState<Surface>(defaultSurface)
  const [variant, setVariant] = useState<string | undefined>(spec.variants?.[0])

  const surfaceBg = surface === 'paper' ? 'var(--paper)' : 'var(--ink-navy)'
  const surfaceFg = surface === 'paper' ? 'var(--ink)' : 'var(--fg-on-navy-1)'

  return (
    <article className="border border-[#25252c] rounded-lg bg-[#16161c] overflow-hidden flex flex-col">
      <header className="flex items-start justify-between gap-3 px-4 py-3 border-b border-[#25252c]">
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-[0.16em] text-coral mb-1">
            {CATEGORY_LABELS[spec.category]}{spec.subcategory && ` · ${spec.subcategory}`}
          </div>
          <h2 className="text-[15px] font-medium text-white truncate">{spec.name}</h2>
          {spec.description && (
            <p className="text-[12px] text-neutral-400 mt-0.5 line-clamp-2">{spec.description}</p>
          )}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {(['paper', 'navy'] as Surface[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSurface(s)}
              className={`text-[10px] uppercase tracking-[0.12em] px-2 py-1 rounded border transition-colors ${
                surface === s
                  ? 'border-coral text-coral'
                  : 'border-[#25252c] text-neutral-400 hover:text-neutral-200'
              }`}
              aria-pressed={surface === s}
            >
              {s}
            </button>
          ))}
        </div>
      </header>

      {spec.variants && spec.variants.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 px-4 py-2 border-b border-[#25252c]">
          <span className="text-[10px] uppercase tracking-[0.16em] text-neutral-500 mr-1">Variants</span>
          {spec.variants.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={`text-[11px] px-2 py-0.5 rounded border transition-colors ${
                variant === v
                  ? 'border-coral text-coral bg-coral/10'
                  : 'border-[#25252c] text-neutral-300 hover:border-neutral-500'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      )}

      <div
        className="relative min-h-[260px] flex items-center justify-center p-6 overflow-hidden"
        style={{ background: surfaceBg, color: surfaceFg }}
      >
        <spec.Preview surface={surface} variant={variant} />
      </div>

      {spec.rules && spec.rules.length > 0 && (
        <div className="px-4 py-3 border-t border-[#25252c] bg-[#0e0e13]">
          <div className="text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-1.5">Rules</div>
          <ul className="space-y-1">
            {spec.rules.map((r, i) => (
              <li key={i} className="text-[12px] text-neutral-300 leading-relaxed flex gap-2">
                <span className="text-coral shrink-0">·</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <CodeBlock code={spec.source} />
    </article>
  )
}
