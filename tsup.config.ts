import { defineConfig } from 'tsup'
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'foundation/index': 'src/foundation/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: { resolve: false },
  tsconfig: './tsconfig.pkg.json',
  splitting: false,
  sourcemap: true,
  clean: true,
  treeshake: true,
  external: ['react', 'react-dom', 'motion', 'motion/react'],
  outDir: 'dist',
  outExtension({ format }) {
    return { js: format === 'cjs' ? '.cjs' : '.js' }
  },
  async onSuccess() {
    // Copy raw foundation CSS + fonts so consumers can `import '@nza/design-system/tokens.css'`
    const distFoundation = resolve('dist/foundation')
    mkdirSync(distFoundation, { recursive: true })
    copyFileSync('src/foundation/tokens.css', join(distFoundation, 'tokens.css'))
    copyFileSync('src/foundation/fonts.css', join(distFoundation, 'fonts.css'))
    copyFileSync('src/foundation/reset.css', join(distFoundation, 'reset.css'))
    const distFonts = join(distFoundation, 'fonts')
    mkdirSync(distFonts, { recursive: true })
    for (const file of readdirSync('src/foundation/fonts')) {
      copyFileSync(join('src/foundation/fonts', file), join(distFonts, file))
    }
  },
})
