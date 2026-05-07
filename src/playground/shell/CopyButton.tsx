import { useState } from 'react'
import copy from 'clipboard-copy'

interface Props {
  text: string
  label?: string
  className?: string
}

export default function CopyButton({ text, label = 'Copy code', className = '' }: Props) {
  const [copied, setCopied] = useState(false)
  const onClick = async () => {
    await copy(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-[11px] uppercase tracking-[0.12em] font-medium px-3 py-1.5 rounded-md border border-[#25252c] hover:border-coral hover:text-coral transition-colors ${className}`}
    >
      {copied ? 'Copied' : label}
    </button>
  )
}
