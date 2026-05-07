import { colors, fontSizes, fonts, spacing, motion } from '../../foundation'

const swatch = (label: string, value: string) => (
  <div key={label} className="flex items-center gap-3 py-1.5">
    <span
      className="inline-block w-6 h-6 rounded-sm border border-[#25252c]"
      style={{ background: value }}
    />
    <span className="text-[12px] text-neutral-300 font-mono">{label}</span>
    <span className="text-[11px] text-neutral-500 font-mono ml-auto">{value}</span>
  </div>
)

const row = (label: string, value: string) => (
  <div key={label} className="flex items-center justify-between py-1 border-b border-[#1f1f25]">
    <span className="text-[12px] text-neutral-300 font-mono">{label}</span>
    <span className="text-[11px] text-neutral-500 font-mono">{value}</span>
  </div>
)

export default function FoundationPanel() {
  return (
    <div className="space-y-6 text-[14px]">
      <section>
        <h3 className="text-[11px] uppercase tracking-[0.16em] text-coral mb-2">Brand anchors</h3>
        {Object.entries(colors).slice(0, 11).map(([k, v]) => swatch(k, v))}
      </section>
      <section>
        <h3 className="text-[11px] uppercase tracking-[0.16em] text-coral mb-2">Lens accents</h3>
        {Object.entries(colors).slice(11).map(([k, v]) => swatch(k, v))}
      </section>
      <section>
        <h3 className="text-[11px] uppercase tracking-[0.16em] text-coral mb-2">Type families</h3>
        {Object.entries(fonts).map(([k, v]) => row(k, v))}
      </section>
      <section>
        <h3 className="text-[11px] uppercase tracking-[0.16em] text-coral mb-2">Type scale</h3>
        {Object.entries(fontSizes).map(([k, v]) => row(k, v))}
      </section>
      <section>
        <h3 className="text-[11px] uppercase tracking-[0.16em] text-coral mb-2">Spacing</h3>
        {Object.entries(spacing).map(([k, v]) => row(k, v))}
      </section>
      <section>
        <h3 className="text-[11px] uppercase tracking-[0.16em] text-coral mb-2">Motion</h3>
        {Object.entries(motion).map(([k, v]) => row(k, v))}
      </section>
    </div>
  )
}
