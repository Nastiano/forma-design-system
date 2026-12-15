import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router'
import { FrameBar } from './components/FrameBar.tsx'
import { ComponentPage, NotFound, Overview } from './docs/pages.tsx'
import { DOCS } from './docs/registry.ts'
import { TokensPage } from './docs/TokensPage.tsx'
import { useI18n } from './lib/i18n.ts'

type Theme = 'light' | 'dark'
function initialTheme(): Theme {
  try {
    const stored = localStorage.getItem('forma.theme')
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // Storage unavailable.
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { m } = useI18n()
  const item = ({ isActive }: { isActive: boolean }) =>
    `block rounded-md px-3 py-1.5 text-[15px] ${isActive ? 'bg-accent-soft font-semibold text-accent-text' : 'text-muted hover:bg-surface hover:text-ink'}`
  return (
    <nav aria-label={m.title} className="grid gap-6">
      <ul className="grid gap-0.5">
        <li>
          <NavLink to="/" end className={item} onClick={onNavigate}>
            {m.nav.overview}
          </NavLink>
        </li>
        <li>
          <NavLink to="/tokens" className={item} onClick={onNavigate}>
            {m.nav.tokens}
          </NavLink>
        </li>
      </ul>
      <div className="grid gap-1">
        <h2 className="px-3 text-xs font-semibold tracking-wide text-muted">{m.nav.components}</h2>
        <ul className="grid gap-0.5">
          {DOCS.map((doc) => (
            <li key={doc.slug}>
              <NavLink to={`/components/${doc.slug}`} className={item} onClick={onNavigate}>
                {doc.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export function App() {
  const { m } = useI18n()
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('forma.theme', theme)
    } catch {
      // Storage unavailable: the choice lasts for this visit only.
    }
  }, [theme])
  useEffect(() => {
    if (pathname) window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <FrameBar />
      <div className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center gap-3 px-4 sm:px-6">
          <button
            type="button"
            className="grid size-10 place-items-center rounded-md hover:bg-surface lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-nav"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? m.nav.close : m.nav.menu}
          >
            {menu ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
          <NavLink to="/" className="inline-flex items-center gap-2 text-lg font-semibold">
            <span className="grid size-6 place-items-center rounded-md bg-accent text-xs font-bold text-accent-ink" aria-hidden>
              F
            </span>
            {m.title}
          </NavLink>
          <fieldset className="ml-auto flex rounded-full border border-line p-0.5">
            <legend className="sr-only">{m.theme.label}</legend>
            {(['light', 'dark'] as Theme[]).map((t) => (
              <label key={t} className={`relative inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-semibold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${theme === t ? 'bg-ink text-bg' : 'text-muted hover:text-ink'}`}>
                <input type="radio" name="theme" className="sr-only" checked={theme === t} onChange={() => setTheme(t)} />
                {t === 'light' ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
                {m.theme[t]}
              </label>
            ))}
          </fieldset>
        </div>
      </div>
      {menu && (
        <div id="mobile-nav" className="border-b border-line bg-bg px-4 py-4 lg:hidden">
          <Sidebar onNavigate={() => setMenu(false)} />
        </div>
      )}
      <div className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,1fr)] gap-10 px-4 pt-10 pb-20 sm:px-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-20 max-h-[calc(100svh-6rem)] overflow-y-auto pb-6">
            <Sidebar />
          </div>
        </aside>
        <main className="min-w-0">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/tokens" element={<TokensPage />} />
            <Route path="/components/:slug" element={<ComponentPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </>
  )
}
