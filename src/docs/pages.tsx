import { Check, ChevronLeft, ChevronRight, Copy } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useI18n } from '../lib/i18n.ts'
import { DOCS, type Doc } from './registry.ts'
import type { Values } from './previews.tsx'

export function Overview() {
  const { m, lang } = useI18n()
  return (
    <div className="grid gap-12">
      <header className="grid gap-4">
        <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">{m.title}</h1>
        <p className="max-w-2xl text-lg text-muted">{m.tagline}</p>
        <p className="max-w-2xl text-sm text-muted">{m.overview.honest}</p>
      </header>
      <section aria-labelledby="principles" className="grid gap-4">
        <h2 id="principles" className="text-2xl font-semibold">
          {m.overview.principles}
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {m.overview.items.map(([title, body]) => (
            <li key={title} className="grid content-start gap-1.5 border-t-2 border-accent pt-3">
              <h3 className="font-semibold">{title}</h3>
              <p className="text-[15px] text-muted">{body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="all" className="grid gap-4">
        <h2 id="all" className="text-2xl font-semibold">
          {m.overview.all} <span className="text-muted">{DOCS.length}</span>
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-3">
          {DOCS.map((doc) => (
            <li key={doc.slug}>
              <Link to={`/components/${doc.slug}`} className="group grid h-full gap-3 rounded-xl border border-line p-3 hover:border-accent">
                <div className="pointer-events-none grid h-36 place-items-center overflow-hidden rounded-lg bg-surface p-4" aria-hidden inert>
                  <doc.Preview v={doc.defaults} lang={lang} />
                </div>
                <div className="grid gap-0.5 px-1 pb-1">
                  <span className="font-semibold group-hover:text-accent-text">{doc.name}</span>
                  <span className="text-sm text-muted">{doc.summary[lang]}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function CodeBlock({ code }: { code: string }) {
  const { m } = useI18n()
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setState('copied')
    } catch {
      setState('failed')
    }
    window.setTimeout(() => setState('idle'), 2000)
  }
  return (
    <div className="relative overflow-hidden rounded-xl bg-[#16161d] text-[#ececf3]">
      <button
        type="button"
        onClick={copyCode}
        className="absolute top-2 right-2 inline-flex h-8 items-center gap-1.5 rounded-md bg-white/10 px-2.5 text-sm font-semibold hover:bg-white/20"
      >
        {state === 'copied' ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
        {state === 'copied' ? m.doc.copied : m.doc.copy}
      </button>
      <pre className="overflow-x-auto p-4 pt-12 font-mono text-[13.5px] leading-relaxed sm:pt-4 sm:pr-32">
        <code>{code}</code>
      </pre>
      <p className="sr-only" aria-live="polite">
        {state === 'copied' ? m.doc.copied : state === 'failed' ? m.doc.copyFailed : ''}
      </p>
      {state === 'failed' && <p className="px-4 pb-3 text-sm text-[#ffb3b9]">{m.doc.copyFailed}</p>}
    </div>
  )
}

function Controls({ doc, values, onChange }: { doc: Doc; values: Values; onChange: (v: Values) => void }) {
  if (doc.controls.length === 0) return null
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-3">
      {doc.controls.map((c) =>
        c.options === 'boolean' ? (
          <label key={c.key} className="inline-flex items-center gap-2 font-mono text-sm">
            <input type="checkbox" className="size-4 accent-accent" checked={values[c.key] === true} onChange={(e) => onChange({ ...values, [c.key]: e.target.checked })} />
            {c.key}
          </label>
        ) : (
          <label key={c.key} className="inline-flex items-center gap-2 font-mono text-sm">
            {c.key}
            <select className="h-8 rounded-md border border-line bg-bg px-2" value={String(values[c.key])} onChange={(e) => onChange({ ...values, [c.key]: e.target.value })}>
              {c.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </label>
        ),
      )}
    </div>
  )
}

export function ComponentPage() {
  const { slug } = useParams()
  const index = DOCS.findIndex((d) => d.slug === slug)
  if (index < 0) return <NotFound />
  return <DocView key={DOCS[index].slug} index={index} />
}

function DocView({ index }: { index: number }) {
  const { m, lang } = useI18n()
  const doc = DOCS[index]
  const [values, setValues] = useState<Values>(doc.defaults)
  const prev = DOCS[index - 1]
  const next = DOCS[index + 1]
  return (
    <article className="grid gap-8">
      <header className="grid gap-2">
        <p className="font-mono text-sm text-accent-text">
          {String(index + 1).padStart(2, '0')} / {DOCS.length}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{doc.name}</h1>
        <p className="max-w-2xl text-lg text-muted">{doc.summary[lang]}</p>
      </header>

      <section aria-labelledby="preview" className="grid gap-3">
        <h2 id="preview" className="sr-only">
          {m.doc.preview}
        </h2>
        <div
          className="grid min-h-56 place-items-center rounded-xl border border-line p-6 sm:p-10"
          style={{ backgroundImage: 'radial-gradient(var(--forma-line) 1px, transparent 1px)', backgroundSize: '16px 16px' }}
          data-testid="stage"
        >
          <doc.Preview v={values} lang={lang} />
        </div>
        {doc.controls.length > 0 && (
          <div className="grid gap-2 rounded-xl bg-surface p-4">
            <h3 className="text-sm font-semibold text-muted">{m.doc.props}</h3>
            <Controls doc={doc} values={values} onChange={setValues} />
          </div>
        )}
      </section>

      <section aria-labelledby="code" className="grid gap-3">
        <h2 id="code" className="text-xl font-semibold">
          {m.doc.code}
        </h2>
        <CodeBlock code={doc.code(values, lang)} />
      </section>

      <section aria-labelledby="a11y" className="grid gap-3">
        <h2 id="a11y" className="text-xl font-semibold">
          {m.doc.a11y}
        </h2>
        <ul className="grid max-w-3xl gap-2">
          {doc.a11y[lang].map((note) => (
            <li key={note} className="flex gap-2.5 text-[15px]">
              <Check className="mt-1 size-4 shrink-0 text-success" aria-hidden />
              {note}
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label={m.nav.components} className="flex justify-between gap-3 border-t border-line pt-6">
        {prev ? (
          <Link to={`/components/${prev.slug}`} className="inline-flex items-center gap-1 font-semibold hover:text-accent-text">
            <ChevronLeft className="size-4" aria-hidden />
            <span>
              <span className="sr-only">{m.doc.prev}: </span>
              {prev.name}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/components/${next.slug}`} className="inline-flex items-center gap-1 font-semibold hover:text-accent-text">
            <span>
              <span className="sr-only">{m.doc.next}: </span>
              {next.name}
            </span>
            <ChevronRight className="size-4" aria-hidden />
          </Link>
        )}
      </nav>
    </article>
  )
}

export function NotFound() {
  const { m } = useI18n()
  return (
    <div className="grid gap-3">
      <h1 className="text-3xl font-semibold">404</h1>
      <p className="text-muted">{m.notFound}</p>
      <Link to="/" className="font-semibold text-accent-text underline">
        {m.nav.overview}
      </Link>
    </div>
  )
}
