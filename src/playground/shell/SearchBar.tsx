interface Props {
  value: string
  onChange: (v: string) => void
  count: number
  total: number
}

export default function SearchBar({ value, onChange, count, total }: Props) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex-1">
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search components, categories, rules…"
          className="w-full bg-[#16161c] border border-[#25252c] rounded-md px-3 py-2 text-[14px] placeholder:text-neutral-500 focus:outline-none focus:border-coral transition-colors text-white"
        />
      </div>
      <span className="text-[12px] text-neutral-500 whitespace-nowrap">{count} / {total}</span>
    </div>
  )
}
