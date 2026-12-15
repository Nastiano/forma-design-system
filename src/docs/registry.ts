import type { ComponentType } from 'react'
import type { Lang } from '../lib/i18n.ts'
import { copy } from './copy.ts'
import * as P from './previews.tsx'
import type { PreviewProps, Values } from './previews.tsx'

export interface Control {
  key: string
  /** A list of choices, or a boolean toggle. */
  options: readonly string[] | 'boolean'
}

export interface Doc {
  slug: string
  name: string
  summary: Record<Lang, string>
  a11y: Record<Lang, string[]>
  controls: Control[]
  defaults: Values
  Preview: ComponentType<PreviewProps>
  code: (v: Values, lang: Lang) => string
}

const q = (text: string) => JSON.stringify(text)
/** Writes JSX attributes, leaving out defaults and false booleans. */
function attrs(v: Values, defaults: Record<string, string | boolean> = {}) {
  return Object.entries(v)
    .filter(([k, value]) => value !== false && defaults[k] !== value)
    .map(([k, value]) => (value === true ? ` ${k}` : ` ${k}=${q(String(value))}`))
    .join('')
}

const sizes = ['sm', 'md', 'lg'] as const

export const DOCS: Doc[] = [
  {
    slug: 'button',
    name: 'Button',
    summary: { en: 'Starts an action. One primary button per view; the rest secondary or ghost.', es: 'Inicia una acción. Un botón primario por vista; el resto, secundario o fantasma.' },
    a11y: {
      en: ['Uses a real <button>, so Enter and Space work without extra code.', 'Loading sets aria-busy and disables the button to prevent double submits.', 'Labels name the result (“Save changes”), not the mechanism (“Submit”).'],
      es: ['Usa un <button> real, así Enter y Espacio funcionan sin código extra.', 'Al cargar fija aria-busy y desactiva el botón para evitar envíos dobles.', 'Las etiquetas nombran el resultado («Guardar cambios»), no el mecanismo («Enviar»).'],
    },
    controls: [{ key: 'variant', options: ['primary', 'secondary', 'ghost', 'danger'] }, { key: 'size', options: sizes }, { key: 'loading', options: 'boolean' }, { key: 'disabled', options: 'boolean' }],
    defaults: { variant: 'primary', size: 'md', loading: false, disabled: false },
    Preview: P.ButtonPreview,
    code: (v, lang) => `<Button${attrs(v, { variant: 'primary', size: 'md' })}>${copy(lang).save}</Button>`,
  },
  {
    slug: 'icon-button',
    name: 'IconButton',
    summary: { en: 'A compact button that shows only an icon. The label is required.', es: 'Un botón compacto que solo muestra un ícono. La etiqueta es obligatoria.' },
    a11y: {
      en: ['label becomes aria-label and a native tooltip, so the button has a name for screen readers.', 'The icon itself is aria-hidden.', 'Sizes keep a 32 px minimum target; use md (40 px) or larger on touch screens.'],
      es: ['label se usa como aria-label y como tooltip nativo, así el botón tiene nombre para lectores de pantalla.', 'El ícono queda con aria-hidden.', 'Los tamaños mantienen un área mínima de 32 px; usa md (40 px) o más en pantallas táctiles.'],
    },
    controls: [{ key: 'icon', options: ['settings', 'bell', 'trash'] }, { key: 'variant', options: ['ghost', 'secondary', 'primary'] }, { key: 'size', options: sizes }],
    defaults: { icon: 'settings', variant: 'ghost', size: 'md' },
    Preview: P.IconButtonPreview,
    code: (v, lang) => {
      const label = { settings: copy(lang).settings, bell: copy(lang).notifications, trash: copy(lang).delete }[String(v.icon)]
      const icon = { settings: 'Settings', bell: 'Bell', trash: 'Trash2' }[String(v.icon)]
      return `<IconButton label=${q(label!)} icon={<${icon} aria-hidden />}${attrs({ variant: v.variant, size: v.size }, { variant: 'ghost', size: 'md' })} />`
    },
  },
  {
    slug: 'text-field',
    name: 'TextField',
    summary: { en: 'A single-line input with its label, hint and error message.', es: 'Un campo de una línea con su etiqueta, ayuda y mensaje de error.' },
    a11y: {
      en: ['The label is a real <label for>, so clicking it focuses the input.', 'Hint and error are linked with aria-describedby; aria-invalid marks the error.', 'Errors say how to fix the value and show an icon, not only red.'],
      es: ['La etiqueta es un <label for> real; al hacer clic enfoca el campo.', 'La ayuda y el error se enlazan con aria-describedby; aria-invalid marca el error.', 'Los errores dicen cómo corregir el valor y muestran un ícono, no solo rojo.'],
    },
    controls: [{ key: 'size', options: sizes }, { key: 'hint', options: 'boolean' }, { key: 'error', options: 'boolean' }, { key: 'required', options: 'boolean' }, { key: 'disabled', options: 'boolean' }],
    defaults: { size: 'md', hint: true, error: false, required: false, disabled: false },
    Preview: P.TextFieldPreview,
    code: (v, lang) => {
      const t = copy(lang)
      return `<TextField\n  label=${q(t.email)}\n  type="email"${v.size !== 'md' ? `\n  size=${q(String(v.size))}` : ''}${v.hint ? `\n  hint=${q(t.emailHint)}` : ''}${v.error ? `\n  error=${q(t.emailError)}` : ''}${v.required ? '\n  required' : ''}${v.disabled ? '\n  disabled' : ''}\n/>`
    },
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    summary: { en: 'Multi-line text with an optional live character count.', es: 'Texto de varias líneas con contador de caracteres opcional.' },
    a11y: {
      en: ['Same label, hint and error wiring as TextField.', 'maxLength is enforced by the browser; the counter is visible text, not an announcement on every key.'],
      es: ['La misma conexión de etiqueta, ayuda y error que TextField.', 'El navegador aplica maxLength; el contador es texto visible y no se anuncia en cada tecla.'],
    },
    controls: [{ key: 'counter', options: 'boolean' }, { key: 'error', options: 'boolean' }],
    defaults: { counter: true, error: false },
    Preview: P.TextareaPreview,
    code: (v, lang) => `<Textarea label=${q(copy(lang).message)}${v.counter ? ' maxLength={140}' : ''} hint=${q(copy(lang).messageHint)}${v.error ? ` error=${q(copy(lang).required)}` : ''} />`,
  },
  {
    slug: 'select',
    name: 'Select',
    summary: { en: 'Choose one option from a short list. Built on the native <select>.', es: 'Elige una opción de una lista corta. Construido sobre el <select> nativo.' },
    a11y: {
      en: ['The native element brings type-ahead, arrow keys and the phone’s own picker.', 'For more than about 15 options, consider a searchable field instead.'],
      es: ['El elemento nativo trae búsqueda al escribir, flechas y el selector propio del teléfono.', 'Con más de unas 15 opciones, conviene un campo con búsqueda.'],
    },
    controls: [{ key: 'error', options: 'boolean' }, { key: 'disabled', options: 'boolean' }],
    defaults: { error: false, disabled: false },
    Preview: P.SelectPreview,
    code: (v, lang) => `<Select\n  label=${q(copy(lang).country)}\n  options={countries}\n  defaultValue="cl"${v.error ? `\n  error=${q(copy(lang).required)}` : ''}${v.disabled ? '\n  disabled' : ''}\n/>`,
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    summary: { en: 'An independent yes/no choice inside a form, applied when the form is sent.', es: 'Una elección sí/no independiente dentro de un formulario; se aplica al enviarlo.' },
    a11y: {
      en: ['Native checkbox: Space toggles it and its state is announced.', 'The description is linked with aria-describedby.', 'For settings that apply at once, use Switch.'],
      es: ['Checkbox nativo: Espacio lo cambia y su estado se anuncia.', 'La descripción se enlaza con aria-describedby.', 'Para ajustes que se aplican al instante, usa Switch.'],
    },
    controls: [{ key: 'checked', options: 'boolean' }, { key: 'description', options: 'boolean' }, { key: 'disabled', options: 'boolean' }],
    defaults: { checked: false, description: true, disabled: false },
    Preview: P.CheckboxPreview,
    code: (v, lang) => `<Checkbox label=${q(copy(lang).terms)}${v.description ? ` description=${q(copy(lang).termsHint)}` : ''}${v.checked ? ' defaultChecked' : ''}${v.disabled ? ' disabled' : ''} />`,
  },
  {
    slug: 'switch',
    name: 'Switch',
    summary: { en: 'Turns a setting on or off immediately, with no save button.', es: 'Activa o desactiva un ajuste al instante, sin botón de guardar.' },
    a11y: {
      en: ['A button with role="switch" and aria-checked, announced as “on” or “off”.', 'The visible label is part of the button, so the whole row is clickable.'],
      es: ['Un botón con role="switch" y aria-checked, que se anuncia como «activado» o «desactivado».', 'La etiqueta visible es parte del botón: toda la fila se puede pulsar.'],
    },
    controls: [{ key: 'disabled', options: 'boolean' }],
    defaults: { disabled: false },
    Preview: P.SwitchPreview,
    code: (v, lang) => `const [on, setOn] = useState(true)\n\n<Switch label=${q(copy(lang).emailAlerts)} checked={on} onChange={setOn}${v.disabled ? ' disabled' : ''} />`,
  },
  {
    slug: 'radio-group',
    name: 'RadioGroup',
    summary: { en: 'Pick exactly one of a few visible options.', es: 'Elige exactamente una de pocas opciones visibles.' },
    a11y: {
      en: ['Native radios in a <fieldset> with a <legend>: the group is named once.', 'Arrow keys move between options; Tab leaves the group.'],
      es: ['Radios nativos dentro de un <fieldset> con <legend>: el grupo se nombra una vez.', 'Las flechas mueven entre opciones; Tab sale del grupo.'],
    },
    controls: [{ key: 'layout', options: ['stacked', 'inline'] }],
    defaults: { layout: 'stacked' },
    Preview: P.RadioGroupPreview,
    code: (v, lang) => `<RadioGroup\n  legend=${q(copy(lang).frequency)}\n  options={frequencies}\n  value={value}\n  onChange={setValue}${v.layout === 'inline' ? '\n  inline' : ''}\n/>`,
  },
  {
    slug: 'badge',
    name: 'Badge',
    summary: { en: 'A short status or category label.', es: 'Una etiqueta corta de estado o categoría.' },
    a11y: {
      en: ['The word carries the meaning; tone colour only reinforces it.', 'Every tone keeps text contrast above 4.5:1 in both themes.'],
      es: ['La palabra lleva el significado; el color solo lo refuerza.', 'Cada tono mantiene un contraste de texto sobre 4,5:1 en ambos temas.'],
    },
    controls: [{ key: 'tone', options: ['neutral', 'accent', 'success', 'warning', 'danger'] }],
    defaults: { tone: 'success' },
    Preview: P.BadgePreview,
    code: (v, lang) => `<Badge tone=${q(String(v.tone))}>${copy(lang).tones[v.tone as keyof ReturnType<typeof copy>['tones']]}</Badge>`,
  },
  {
    slug: 'alert',
    name: 'Alert',
    summary: { en: 'A message about the page or a task: information, success, warning or error.', es: 'Un mensaje sobre la página o una tarea: información, éxito, advertencia o error.' },
    a11y: {
      en: ['Warnings and errors use role="alert" (announced at once); others use role="status".', 'Each tone has its own icon and a title, so the meaning never depends on colour.', 'The dismiss button has its own label.'],
      es: ['Advertencias y errores usan role="alert" (se anuncian al instante); los demás, role="status".', 'Cada tono tiene su ícono y un título: el significado nunca depende del color.', 'El botón para descartar tiene su propia etiqueta.'],
    },
    controls: [{ key: 'tone', options: ['accent', 'success', 'warning', 'danger'] }, { key: 'dismissible', options: 'boolean' }],
    defaults: { tone: 'warning', dismissible: true },
    Preview: P.AlertPreview,
    code: (v, lang) => {
      const [title, body] = copy(lang).alerts[v.tone as 'accent']
      return `<Alert tone=${q(String(v.tone))} title=${q(title)}${v.dismissible ? ' onDismiss={hide}' : ''}>\n  ${body}\n</Alert>`
    },
  },
  {
    slug: 'card',
    name: 'Card',
    summary: { en: 'Groups related content and actions about one subject.', es: 'Agrupa contenido y acciones relacionadas con un mismo tema.' },
    a11y: {
      en: ['Renders a <section> with a heading, so it appears in the page outline.', 'Avoid making the whole card clickable when it also holds buttons.'],
      es: ['Genera un <section> con título, así aparece en la estructura de la página.', 'Evita que toda la tarjeta sea clicable si además tiene botones.'],
    },
    controls: [{ key: 'elevated', options: 'boolean' }, { key: 'footer', options: 'boolean' }],
    defaults: { elevated: false, footer: true },
    Preview: P.CardPreview,
    code: (v, lang) => `<Card title=${q(copy(lang).cardTitle)}${v.elevated ? ' elevated' : ''}${v.footer ? ` footer={<Button size="sm">${copy(lang).open}</Button>}` : ''}>\n  ${copy(lang).cardBody}\n</Card>`,
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    summary: { en: 'Switches between views of the same subject without leaving the page.', es: 'Cambia entre vistas del mismo tema sin salir de la página.' },
    a11y: {
      en: ['Follows the WAI-ARIA tabs pattern: tablist, tab, tabpanel with aria-controls and aria-labelledby.', 'Left and Right arrows move and activate tabs; Home and End jump to the ends.', 'Only the active tab is in the Tab order.'],
      es: ['Sigue el patrón de pestañas de WAI-ARIA: tablist, tab y tabpanel con aria-controls y aria-labelledby.', 'Las flechas izquierda y derecha mueven y activan pestañas; Inicio y Fin saltan a los extremos.', 'Solo la pestaña activa está en el orden de tabulación.'],
    },
    controls: [],
    defaults: {},
    Preview: P.TabsPreview,
    code: (_v, lang) => `<Tabs\n  label=${q(copy(lang).account)}\n  tabs={[\n${copy(lang).tabs.map(([id, label, text]) => `    { id: ${q(id)}, label: ${q(label)}, content: <p>${text}</p> },`).join('\n')}\n  ]}\n/>`,
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    summary: { en: 'Asks for a decision or a short input on top of the page.', es: 'Pide una decisión o un dato breve por encima de la página.' },
    a11y: {
      en: ['Uses the native <dialog> with showModal(): focus moves inside, the page behind becomes inert, Escape closes it.', 'aria-labelledby points to the title.', 'Focus returns to the button that opened it.'],
      es: ['Usa el <dialog> nativo con showModal(): el foco entra, la página de fondo queda inerte y Escape lo cierra.', 'aria-labelledby apunta al título.', 'El foco vuelve al botón que lo abrió.'],
    },
    controls: [{ key: 'kind', options: ['standard', 'destructive'] }],
    defaults: { kind: 'standard' },
    Preview: P.DialogPreview,
    code: (v, lang) => {
      const t = copy(lang)
      const danger = v.kind === 'destructive'
      return `<Dialog\n  open={open}\n  onClose={close}\n  title=${q(danger ? t.deleteTitle : t.inviteTitle)}\n  actions={<>\n    <Button variant="ghost" onClick={close}>${t.cancel}</Button>\n    <Button${danger ? ' variant="danger"' : ''} onClick={confirm}>${danger ? t.delete : t.send}</Button>\n  </>}\n>\n  ${danger ? t.deleteBody : t.inviteBody}\n</Dialog>`
    },
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    summary: { en: 'A short extra hint about a control, on hover or keyboard focus.', es: 'Una pista breve extra sobre un control, al pasar el cursor o enfocar con teclado.' },
    a11y: {
      en: ['Shown on focus as well as hover; Escape hides it.', 'Linked with aria-describedby, so it is read after the control’s name.', 'Never put essential information or links in a tooltip.'],
      es: ['Aparece al enfocar y al pasar el cursor; Escape lo oculta.', 'Se enlaza con aria-describedby: se lee después del nombre del control.', 'Nunca pongas información esencial ni enlaces en un tooltip.'],
    },
    controls: [{ key: 'side', options: ['top', 'bottom'] }],
    defaults: { side: 'top' },
    Preview: P.TooltipPreview,
    code: (v, lang) => `<Tooltip text=${q(copy(lang).tooltip)}${v.side === 'bottom' ? ' side="bottom"' : ''}>\n  <Button variant="secondary">${copy(lang).hoverMe}</Button>\n</Tooltip>`,
  },
  {
    slug: 'progress',
    name: 'Progress',
    summary: { en: 'Shows how far a task has got, or that it is running when the end is unknown.', es: 'Muestra cuánto avanza una tarea, o que sigue en curso cuando no se sabe el final.' },
    a11y: {
      en: ['The native <progress> element, named by its <label>; screen readers read the percentage.', 'Without a value the browser reports it as indeterminate (busy, no percentage).', 'The animation stops when reduced motion is requested.'],
      es: ['El elemento nativo <progress>, nombrado por su <label>; los lectores de pantalla leen el porcentaje.', 'Sin valor, el navegador lo informa como indeterminado (en curso, sin porcentaje).', 'La animación se detiene si se pide movimiento reducido.'],
    },
    controls: [{ key: 'value', options: ['10', '45', '80', '100'] }, { key: 'tone', options: ['accent', 'success', 'danger'] }, { key: 'indeterminate', options: 'boolean' }],
    defaults: { value: '45', tone: 'accent', indeterminate: false },
    Preview: P.ProgressPreview,
    code: (v, lang) => `<Progress label=${q(copy(lang).uploading)}${v.indeterminate ? '' : ` value={${v.value}}`}${v.tone !== 'accent' ? ` tone=${q(String(v.tone))}` : ''} />`,
  },
]
