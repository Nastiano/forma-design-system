/** Values mirror src/styles.css; tests check the two stay in sync. */
export const COLOR_TOKENS = [
  ['bg', '#ffffff', '#0e0e13', 'Page background'],
  ['surface', '#f5f5f8', '#17171f', 'Raised areas, inputs off'],
  ['ink', '#16161d', '#f1f1f6', 'Body text'],
  ['muted', '#5d5d6c', '#a6a6b8', 'Secondary text'],
  ['line', '#e2e2ea', '#2b2b38', 'Borders, dividers'],
  ['accent', '#5b47e0', '#8d7dff', 'Primary actions, focus'],
  ['accent-text', '#4532c4', '#b4aaff', 'Accent text on soft accent'],
  ['success', '#1b7047', '#55cf8e', 'Positive status'],
  ['warning', '#8a4b00', '#f2b456', 'Needs attention'],
  ['danger', '#c02a37', '#ff7a83', 'Errors, destructive actions'],
] as const
export const TEXT = new Set(['ink', 'muted', 'accent', 'accent-text', 'success', 'warning', 'danger'])

function luminance(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
export function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

