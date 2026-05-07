import type { Category } from '../lib/types'
import { CATEGORY_LABELS, CATEGORY_ORDER } from '../lib/types'

interface Props {
  active: Category | 'all'
  onChange: (c: Category | 'all') => void
  counts: Record<Category | 'all', number>
}

export default function CategoryNav({ active, onChange, counts }: Props) {
  const items: Array<Category | 'all'> = ['all', ...CATEGORY_ORDER]
  return (
    <nav className="flex flex-wrap gap-2">
      {items.map((c) => {
        const isActive = c === active
        const label = c === 'all' ? 'All' : CATEGORY_LABELS[c]
        const count = counts[c] ?? 0
        return (
          <button
            key={c}
            type="button"
            onClick={() => onChange(c)}
            className={`text-[12px] px-3 py-1.5 rounded-md border transition-colors ${
              isActive
                ? 'border-coral text-coral bg-coral/10'
                : 'border-[#25252c] text-neutral-300 hover:text-white hover:border-neutral-500'
            }`}
            aria-pressed={isActive}
          >
            {label}
            <span className="ml-1.5 text-neutral-500">{count}</span>
          </button>
        )
      })}
    </nav>
  )
}
