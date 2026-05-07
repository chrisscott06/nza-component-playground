import { useMemo, useState } from 'react'
import { components } from './lib/componentRegistry'
import type { Category } from './lib/types'
import { CATEGORY_ORDER } from './lib/types'
import type { Surface } from '../foundation'
import ComponentCard from './shell/ComponentCard'
import SearchBar from './shell/SearchBar'
import CategoryNav from './shell/CategoryNav'
import FoundationPanel from './shell/FoundationPanel'

type SortMode = 'category' | 'alphabetical'

export default function App() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all')
  const [defaultSurface, setDefaultSurface] = useState<Surface>('paper')
  const [sort, setSort] = useState<SortMode>('category')
  const [showFoundation, setShowFoundation] = useState(false)

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: components.length }
    for (const cat of CATEGORY_ORDER) c[cat] = 0
    for (const e of components) c[e.category] = (c[e.category] ?? 0) + 1
    return c as Record<Category | 'all', number>
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = components.slice()
    if (activeCategory !== 'all') list = list.filter((e) => e.category === activeCategory)
    if (q) {
      list = list.filter((e) => {
        const hay = [
          e.name,
          e.id,
          e.description ?? '',
          (e.variants ?? []).join(' '),
          (e.rules ?? []).join(' '),
          e.subcategory ?? '',
          e.category,
        ]
          .join(' ')
          .toLowerCase()
        return hay.includes(q)
      })
    }
    if (sort === 'alphabetical') {
      list.sort((a, b) => a.name.localeCompare(b.name))
    } else {
      list.sort((a, b) => {
        const ai = CATEGORY_ORDER.indexOf(a.category)
        const bi = CATEGORY_ORDER.indexOf(b.category)
        if (ai !== bi) return ai - bi
        return a.name.localeCompare(b.name)
      })
    }
    return list
  }, [query, activeCategory, sort])

  return (
    <div className="playground-shell min-h-screen flex flex-col">
      <header className="sticky top-0 z-20 bg-black/85 backdrop-blur border-b border-[#25252c]">
        <div className="max-w-[1600px] mx-auto px-6 py-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-coral">NZA · @nza/design-system</div>
              <h1 className="text-[22px] font-medium text-white">Component playground</h1>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setShowFoundation((s) => !s)}
                className={`text-[11px] uppercase tracking-[0.12em] px-2.5 py-1 rounded border transition-colors ${
                  showFoundation ? 'border-coral text-coral' : 'border-[#25252c] text-neutral-300 hover:text-white'
                }`}
              >
                {showFoundation ? 'Hide foundation' : 'Show foundation'}
              </button>
              <span className="mx-1 h-5 w-px bg-[#25252c]" />
              <span className="text-[11px] uppercase tracking-[0.12em] text-neutral-500 mr-1">Default surface</span>
              {(['paper', 'navy'] as Surface[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setDefaultSurface(s)}
                  className={`text-[11px] uppercase tracking-[0.12em] px-2.5 py-1 rounded border transition-colors ${
                    defaultSurface === s ? 'border-coral text-coral' : 'border-[#25252c] text-neutral-300 hover:text-white'
                  }`}
                  aria-pressed={defaultSurface === s}
                >
                  {s}
                </button>
              ))}
              <span className="mx-1 h-5 w-px bg-[#25252c]" />
              <span className="text-[11px] uppercase tracking-[0.12em] text-neutral-500 mr-1">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortMode)}
                className="text-[12px] bg-[#16161c] border border-[#25252c] rounded px-2 py-1 focus:outline-none focus:border-coral text-white"
              >
                <option value="category">By category</option>
                <option value="alphabetical">Alphabetical</option>
              </select>
            </div>
          </div>
          <SearchBar value={query} onChange={setQuery} count={filtered.length} total={components.length} />
          <CategoryNav active={activeCategory} onChange={setActiveCategory} counts={counts} />
        </div>
      </header>

      <main className="max-w-[1600px] w-full mx-auto px-6 py-8 flex-1 flex gap-8">
        {showFoundation && (
          <aside className="w-[300px] shrink-0 border border-[#25252c] rounded-lg bg-[#16161c] p-4 max-h-[calc(100vh-180px)] overflow-y-auto sticky top-[200px] self-start">
            <h2 className="text-[13px] font-medium text-white mb-1">Foundation reference</h2>
            <p className="text-[11px] text-neutral-500 mb-4">Layer 1 tokens, locked. Source: <span className="font-mono">src/foundation/</span></p>
            <FoundationPanel />
          </aside>
        )}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <p className="text-neutral-400 text-center py-20">No components match those filters.</p>
          ) : (
            <div className={`grid gap-6 grid-cols-1 ${showFoundation ? 'xl:grid-cols-2' : 'md:grid-cols-2 xl:grid-cols-3'}`}>
              {filtered.map((spec) => (
                <ComponentCard key={spec.id} spec={spec} defaultSurface={defaultSurface} />
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-[#25252c] mt-auto">
        <div className="max-w-[1600px] mx-auto px-6 py-4 text-[12px] text-neutral-500 flex items-center justify-between">
          <span>NZA component playground · localhost:5175</span>
          <span>{components.length} specs · {Object.keys(counts).length - 1} categories</span>
        </div>
      </footer>
    </div>
  )
}
