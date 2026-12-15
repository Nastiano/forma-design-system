import { useI18n } from '../lib/i18n.ts'
import { COLOR_TOKENS, contrast, TEXT } from './tokens.ts'

const TYPE = [
  ['display', '48 / 1.05', 600],
  ['h1', '36 / 1.1', 600],
  ['h2', '24 / 1.25', 600],
  ['body', '16 / 1.5', 400],
  ['small', '14 / 1.45', 400],
  ['caption', '12 / 1.4', 600],
] as const

export function TokensPage() {
  const { m, lang } = useI18n()
  const swatch = (hex: string, bg: string, name: string) => (
    <div className="flex items-center gap-2">
      <span className="size-7 shrink-0 rounded-md border border-line" style={{ background: hex }} aria-hidden />
      <span className="font-mono text-sm">
        {hex}
        {TEXT.has(name) && <span className="ml-1.5 text-muted">{contrast(hex, bg).toFixed(1)}:1</span>}
      </span>
    </div>
  )
  return (
    <div className="grid gap-12">
      <header className="grid gap-2">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{m.nav.tokens}</h1>
        <p className="max-w-2xl text-muted">{m.tokens.contrast}</p>
      </header>

      <section aria-labelledby="colours" className="grid gap-3">
        <h2 id="colours" className="text-2xl font-semibold">
          {m.tokens.colours}
        </h2>
        <div className="relative overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[36rem] text-left">
            <thead className="bg-surface text-sm text-muted">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">{m.tokens.token}</th>
                <th scope="col" className="px-4 py-2 font-semibold">{m.tokens.light}</th>
                <th scope="col" className="px-4 py-2 font-semibold">{m.tokens.dark}</th>
                <th scope="col" className="px-4 py-2 font-semibold">{m.tokens.usage}</th>
              </tr>
            </thead>
            <tbody>
              {COLOR_TOKENS.map(([name, light, dark, use]) => (
                <tr key={name} className="border-t border-line" data-testid="token">
                  <th scope="row" className="px-4 py-2.5 text-left font-mono text-sm font-medium">--forma-{name}</th>
                  <td className="px-4 py-2.5">{swatch(light, '#ffffff', name)}</td>
                  <td className="px-4 py-2.5">{swatch(dark, '#0e0e13', name)}</td>
                  <td className="px-4 py-2.5 text-sm text-muted">{lang === 'es' ? USE_ES[name] : use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="type" className="grid gap-3">
        <h2 id="type" className="text-2xl font-semibold">
          {m.tokens.type}
        </h2>
        <ul className="grid gap-3">
          {TYPE.map(([name, metric, weight]) => {
            const px = Number(metric.split(' ')[0])
            return (
              <li key={name} className="grid items-baseline gap-1 border-b border-line pb-3 sm:grid-cols-[9rem_1fr]">
                <span className="font-mono text-sm text-muted">
                  {name} · {metric}
                </span>
                <span className="truncate" style={{ fontSize: px, fontWeight: weight, lineHeight: metric.split('/ ')[1] }}>
                  Instrument Sans
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="grid gap-10 md:grid-cols-2">
        <section aria-labelledby="radius" className="grid content-start gap-3">
          <h2 id="radius" className="text-2xl font-semibold">
            {m.tokens.radius}
          </h2>
          <ul className="flex flex-wrap gap-4">
            {[['sm', 4], ['md', 6], ['lg', 8], ['xl', 12], ['full', 999]].map(([name, r]) => (
              <li key={name} className="grid justify-items-center gap-1.5">
                <span className="size-14 border-2 border-accent bg-accent-soft" style={{ borderRadius: Number(r) }} aria-hidden />
                <span className="font-mono text-xs text-muted">
                  {name} {r === 999 ? '' : `${r}px`}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="spacing" className="grid content-start gap-3">
          <h2 id="spacing" className="text-2xl font-semibold">
            {m.tokens.spacing}
          </h2>
          <ul className="grid gap-1.5">
            {[4, 8, 12, 16, 24, 32, 48].map((px) => (
              <li key={px} className="flex items-center gap-3">
                <span className="w-12 font-mono text-xs text-muted">{px}px</span>
                <span className="h-3 rounded-sm bg-accent" style={{ width: px * 3 }} aria-hidden />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

const USE_ES: Record<string, string> = {
  bg: 'Fondo de la página',
  surface: 'Áreas elevadas, campos',
  ink: 'Texto principal',
  muted: 'Texto secundario',
  line: 'Bordes y divisores',
  accent: 'Acciones principales, foco',
  'accent-text': 'Texto de acento sobre acento suave',
  success: 'Estado positivo',
  warning: 'Requiere atención',
  danger: 'Errores, acciones destructivas',
}
