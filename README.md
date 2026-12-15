# Forma — design system demo

Project 06 of [Ignacio Hormazabal's portfolio](https://nastiano.github.io/work/forma/). A short, working demo: the components are real and tested, but Forma is not published as an npm package.

## What it contains

- **Tokens** as CSS variables (`--forma-*`): colour for light and dark themes, type scale, radius, spacing. Every text colour reaches WCAG AA (4.5:1) in both themes; a unit test checks it and keeps the Tokens page in sync with `src/styles.css`.
- **Fifteen React components** in `src/forma/index.tsx`: Button, IconButton, TextField, Textarea, Select, Checkbox, Switch, RadioGroup, Badge, Alert, Card, Tabs, Dialog, Tooltip, Progress.
- **Documentation site**: one page per component with a live preview, options that change it, the matching code with a copy button, and accessibility notes. Light and dark themes, English and Spanish.

Native elements are used where they exist (`<select>`, checkbox, radio, `<dialog>`, `<progress>`), so keyboard and screen-reader behaviour comes from the browser. Tabs follow the WAI-ARIA tabs pattern.

## Development

```bash
npm ci
npm run dev          # http://localhost:4179
npm run lint && npm run typecheck
npm test             # tokens, registry and component behaviour (Vitest + Testing Library)
npm run test:e2e     # Playwright: every page on desktop, tablet and phone
```

Stack: React 19, TypeScript, Vite, Tailwind CSS 4, lucide-react. No backend.

## Licence

MIT — see [LICENSE](LICENSE). Demo data and illustrations in this repository are invented.
