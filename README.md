# Forma

A small design system: tokens, fifteen accessible React components, light and dark themes. An independent portfolio project: a short, working demo application, not a commercial product.

**Live demo:** https://nastiano.github.io/forma-design-system/
Published with GitHub Pages; the latest deployment finished successfully on 2026-12-15. Data mode of the published demo: Static documentation site; no data.

## Purpose

Shows token-driven theming and accessible components documented with live previews and copyable code.

## Key features

- Tokens as CSS variables (`--forma-*`): colour for light and dark, type scale, radius, spacing. Every text colour reaches WCAG AA (4.5:1) in both themes; a unit test checks it.
- Fifteen components: Button, IconButton, TextField, Textarea, Select, Checkbox, Switch, RadioGroup, Badge, Alert, Card, Tabs, Dialog, Tooltip, Progress.
- One documentation page per component: live preview, options that change it, matching code with a copy button, accessibility notes.
- Light and dark themes; English and Spanish.

## Screenshot

![Forma demo](docs/screenshot.webp)

## Technology stack

- React 19, TypeScript, Vite
- Tailwind CSS 4 mapped to CSS-variable tokens
- lucide-react icons

## Architecture overview

- Components in `src/forma/index.tsx` use only token names, so themes change values without touching components.
- Native elements where they exist (`<select>`, checkbox, radio, `<dialog>`, `<progress>`); Tabs follow the WAI-ARIA tabs pattern.
- The docs registry (`src/docs/registry.ts`) generates previews, options and code from one description per component.

## Requirements

- Node.js 22 or newer and npm
- For end-to-end tests: Playwright's Chromium (`npx playwright install chromium`)

## Installation

```bash
git clone https://github.com/Nastiano/forma-design-system.git
cd forma-design-system
npm ci
```

## Local development

```bash
npm run dev          # http://localhost:5173/forma-design-system/
```

## Environment variables

None. The app has no backend and reads no environment variables.

## Backend configuration

None by design.

## Database configuration

None.

## Testing

```bash
npm run lint && npm run typecheck
npm test             # unit and component tests (Vitest)
npm run build && npm run test:e2e   # Playwright on desktop, tablet and phone
```

The GitHub Actions workflow runs lint, type checks and unit tests before every deployment.

## Production build

```bash
npm run build        # output in dist/, base path /forma-design-system/
npm run preview
```

## Deployment

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main` (Settings → Pages → Source: **GitHub Actions**). Routes use the URL hash, so refreshing any page works on Pages without a server.

## Known limitations

- Not published as an npm package.
- No form library integration examples.

## Future improvements

- Publish as a package with versioned releases
- More components (combobox, date picker, toast)
- Visual regression tests

## License

MIT, see [LICENSE](LICENSE). Third-party packages, fonts and icons keep their own licences: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
