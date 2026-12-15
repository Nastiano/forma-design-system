import { createContext, useContext } from 'react'

const en = {
  locale: 'en-US',
  frame: { project: '06 / Forma', back: 'Portfolio', demo: 'Demo', language: 'Language' },
  title: 'Forma',
  tagline: 'A small design system: tokens, fifteen accessible React components, light and dark themes, and live examples you can copy.',
  nav: { overview: 'Overview', tokens: 'Tokens', components: 'Components', menu: 'Menu', close: 'Close menu' },
  theme: { label: 'Theme', light: 'Light', dark: 'Dark' },
  overview: {
    principles: 'Principles',
    items: [
      ['Tokens first', 'Every colour, radius and size comes from a token. Themes swap values; components never change.'],
      ['Native where possible', 'Select, checkbox, radio and dialog use the browser’s own elements, so keyboard and screen-reader support come built in.'],
      ['Readable in both themes', 'Text pairs meet WCAG AA contrast in light and dark. Status never relies on colour alone.'],
    ],
    all: 'All components',
    honest: 'A portfolio demo: the components are real and tested, but Forma is not published as a package.',
  },
  doc: { preview: 'Preview', props: 'Options', code: 'Code', copy: 'Copy code', copied: 'Copied', copyFailed: 'Copy failed: select the code and copy it by hand.', a11y: 'Accessibility', prev: 'Previous', next: 'Next' },
  tokens: {
    colours: 'Colour', type: 'Type scale', radius: 'Radius', spacing: 'Spacing', token: 'Token', light: 'Light', dark: 'Dark', usage: 'Use',
    contrast: 'Contrast against the background is shown for text colours.',
  },
  notFound: 'That page does not exist.',
}
export type Messages = typeof en

const es: Messages = {
  locale: 'es-CL',
  frame: { project: '06 / Forma', back: 'Portafolio', demo: 'Demo', language: 'Idioma' },
  title: 'Forma',
  tagline: 'Un sistema de diseño pequeño: tokens, quince componentes React accesibles, temas claro y oscuro, y ejemplos en vivo que puedes copiar.',
  nav: { overview: 'Resumen', tokens: 'Tokens', components: 'Componentes', menu: 'Menú', close: 'Cerrar menú' },
  theme: { label: 'Tema', light: 'Claro', dark: 'Oscuro' },
  overview: {
    principles: 'Principios',
    items: [
      ['Primero los tokens', 'Cada color, radio y tamaño viene de un token. Los temas cambian valores; los componentes no cambian.'],
      ['Nativo cuando se puede', 'Select, checkbox, radio y dialog usan los elementos del propio navegador, con teclado y lector de pantalla incluidos.'],
      ['Legible en ambos temas', 'Los pares de texto cumplen el contraste WCAG AA en claro y oscuro. Un estado nunca depende solo del color.'],
    ],
    all: 'Todos los componentes',
    honest: 'Una demo de portafolio: los componentes son reales y tienen pruebas, pero Forma no está publicado como paquete.',
  },
  doc: { preview: 'Vista previa', props: 'Opciones', code: 'Código', copy: 'Copiar código', copied: 'Copiado', copyFailed: 'No se pudo copiar: selecciona el código y cópialo a mano.', a11y: 'Accesibilidad', prev: 'Anterior', next: 'Siguiente' },
  tokens: {
    colours: 'Color', type: 'Escala tipográfica', radius: 'Radio', spacing: 'Espaciado', token: 'Token', light: 'Claro', dark: 'Oscuro', usage: 'Uso',
    contrast: 'Para los colores de texto se indica el contraste contra el fondo.',
  },
  notFound: 'Esa página no existe.',
}

export type Lang = 'en' | 'es'
export const messages: Record<Lang, Messages> = { en, es }
export function initialLang(): Lang {
  try {
    const stored = localStorage.getItem('forma.lang')
    if (stored === 'en' || stored === 'es') return stored
  } catch {
    // Storage unavailable.
  }
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}
export const I18nContext = createContext<{ lang: Lang; m: Messages; setLang: (lang: Lang) => void }>({ lang: 'en', m: en, setLang: () => {} })
export const useI18n = () => useContext(I18nContext)
