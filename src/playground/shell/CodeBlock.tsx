import { useState } from 'react'
import { Highlight, themes } from 'prism-react-renderer'
import CopyButton from './CopyButton'

interface Props {
  code: string
  language?: string
  collapsed?: boolean
}

export default function CodeBlock({ code, language = 'tsx', collapsed = true }: Props) {
  const [open, setOpen] = useState(!collapsed)
  const lineCount = code.split('\n').length
  const previewCode = open ? code : code.split('\n').slice(0, 14).join('\n')

  return (
    <div className="border-t border-[#25252c]">
      <div className="flex items-center justify-between px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-neutral-400">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-2 hover:text-coral transition-colors"
        >
          <span>{open ? 'Hide' : 'Show'} source</span>
          <span className="text-neutral-600">· {lineCount} lines</span>
        </button>
        <CopyButton text={code} />
      </div>
      <div className={`relative ${open ? '' : 'max-h-[300px]'} overflow-auto`}>
        <Highlight code={previewCode} language={language} theme={themes.vsDark}>
          {({ className, style, tokens, getLineProps, getTokenProps }) => (
            <pre className={`${className} px-4 py-3 text-[12.5px]`} style={{ ...style, background: '#0d0d11' }}>
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })}>
                  <span className="inline-block w-7 text-neutral-600 select-none pr-3 text-right">{i + 1}</span>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </pre>
          )}
        </Highlight>
        {!open && <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0d0d11] to-transparent pointer-events-none" />}
      </div>
    </div>
  )
}
