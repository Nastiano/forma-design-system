import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { DOCS } from '../../src/docs/registry.ts'
import { COLOR_TOKENS, contrast, TEXT } from '../../src/docs/tokens.ts'

const css = readFileSync('src/styles.css', 'utf8') // tests run from the repository root
const block = (selector: string) => css.slice(css.indexOf(selector), css.indexOf('}', css.indexOf(selector)))

describe('tokens', () => {
  it('the Tokens page shows the same values as the stylesheet', () => {
    const light = block(":root,")
    const dark = block("[data-theme='dark'] {")
    for (const [name, l, d] of COLOR_TOKENS) {
      expect(light).toContain(`--forma-${name}: ${l};`)
      expect(dark).toContain(`--forma-${name}: ${d};`)
    }
  })

  it('every text colour reaches WCAG AA (4.5:1) on its background in both themes', () => {
    for (const [name, l, d] of COLOR_TOKENS) {
      if (!TEXT.has(name)) continue
      expect(contrast(l, '#ffffff'), `${name} light`).toBeGreaterThanOrEqual(4.5)
      expect(contrast(d, '#0e0e13'), `${name} dark`).toBeGreaterThanOrEqual(4.5)
    }
  })
})

describe('docs registry', () => {
  it('documents fifteen components with notes in both languages', () => {
    expect(DOCS).toHaveLength(15)
    expect(new Set(DOCS.map((d) => d.slug)).size).toBe(15)
    for (const d of DOCS) {
      expect(d.a11y.en.length, d.name).toBeGreaterThan(1)
      expect(d.a11y.es).toHaveLength(d.a11y.en.length)
      for (const c of d.controls) expect(d.defaults, `${d.name}.${c.key}`).toHaveProperty(c.key)
    }
  })

  it('code follows the chosen options', () => {
    const button = DOCS.find((d) => d.slug === 'button')!
    expect(button.code(button.defaults, 'en')).toBe('<Button>Save changes</Button>')
    expect(button.code({ ...button.defaults, variant: 'danger', loading: true }, 'es')).toBe('<Button variant="danger" loading>Guardar cambios</Button>')
    const progress = DOCS.find((d) => d.slug === 'progress')!
    expect(progress.code({ ...progress.defaults, indeterminate: true }, 'en')).toBe('<Progress label="Uploading files" />')
  })
})
