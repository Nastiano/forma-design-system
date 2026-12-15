import type { Tone } from '../forma/index.tsx'
import type { Lang } from '../lib/i18n.ts'

/** Example text used inside the live previews and their code. */
const en = {
  save: 'Save changes', settings: 'Settings', notifications: 'Notifications', delete: 'Delete',
  email: 'Email', emailHint: 'We only use it to send receipts.', emailError: 'Enter an email address like name@example.com.',
  message: 'Message', messageHint: 'Plain text, no links.', required: 'This field is required.',
  country: 'Country', countries: [{ value: 'ar', label: 'Argentina' }, { value: 'cl', label: 'Chile' }, { value: 'pe', label: 'Peru' }, { value: 'uy', label: 'Uruguay' }],
  terms: 'I accept the terms', termsHint: 'You can read them before you continue.',
  emailAlerts: 'Email alerts',
  frequency: 'Summary email', frequencies: [{ value: 'day', label: 'Daily' }, { value: 'week', label: 'Weekly' }, { value: 'never', label: 'Never' }],
  tones: { neutral: 'Draft', accent: 'New', success: 'Paid', warning: 'Due soon', danger: 'Overdue' } satisfies Record<Tone, string>,
  alerts: {
    accent: ['Update available', 'Version 2.4 adds dark mode to reports.'],
    success: ['Payment received', 'The invoice was marked as paid.'],
    warning: ['Storage almost full', 'You have used 92% of your space.'],
    danger: ['Payment failed', 'The card was declined. Try another card.'],
  },
  dismiss: 'Dismiss', showAgain: 'Show the alert again',
  cardTitle: 'Quarterly report', cardBody: 'Revenue, costs and margins for the last three months, ready to share.', open: 'Open', download: 'Download',
  account: 'Account settings', tabs: [['profile', 'Profile', 'Your name, photo and contact details.'], ['security', 'Security', 'Password and two-step verification.'], ['billing', 'Billing', 'Plan, payment method and invoices.']] as Array<[string, string, string]>,
  invite: 'Invite a teammate', inviteTitle: 'Invite a teammate', inviteBody: 'They will get an email with a link to join this workspace.', send: 'Send invite', cancel: 'Cancel', close: 'Close',
  deleteProject: 'Delete project', deleteTitle: 'Delete this project?', deleteBody: 'Its files and history are removed for everyone. This cannot be undone.',
  tooltip: 'Copies the link to this page', hoverMe: 'Share',
  uploading: 'Uploading files',
}
type Copy = typeof en

const es: Copy = {
  save: 'Guardar cambios', settings: 'Configuración', notifications: 'Notificaciones', delete: 'Eliminar',
  email: 'Correo', emailHint: 'Solo lo usamos para enviar boletas.', emailError: 'Ingresa un correo como nombre@ejemplo.com.',
  message: 'Mensaje', messageHint: 'Texto simple, sin enlaces.', required: 'Este campo es obligatorio.',
  country: 'País', countries: [{ value: 'ar', label: 'Argentina' }, { value: 'cl', label: 'Chile' }, { value: 'pe', label: 'Perú' }, { value: 'uy', label: 'Uruguay' }],
  terms: 'Acepto los términos', termsHint: 'Puedes leerlos antes de continuar.',
  emailAlerts: 'Alertas por correo',
  frequency: 'Correo de resumen', frequencies: [{ value: 'day', label: 'Diario' }, { value: 'week', label: 'Semanal' }, { value: 'never', label: 'Nunca' }],
  tones: { neutral: 'Borrador', accent: 'Nuevo', success: 'Pagado', warning: 'Por vencer', danger: 'Vencido' },
  alerts: {
    accent: ['Actualización disponible', 'La versión 2.4 agrega modo oscuro a los informes.'],
    success: ['Pago recibido', 'La factura quedó marcada como pagada.'],
    warning: ['Almacenamiento casi lleno', 'Usaste el 92 % de tu espacio.'],
    danger: ['El pago falló', 'La tarjeta fue rechazada. Prueba con otra.'],
  },
  dismiss: 'Descartar', showAgain: 'Mostrar la alerta de nuevo',
  cardTitle: 'Informe trimestral', cardBody: 'Ingresos, costos y márgenes de los últimos tres meses, listo para compartir.', open: 'Abrir', download: 'Descargar',
  account: 'Configuración de la cuenta', tabs: [['profile', 'Perfil', 'Tu nombre, foto y datos de contacto.'], ['security', 'Seguridad', 'Contraseña y verificación en dos pasos.'], ['billing', 'Facturación', 'Plan, medio de pago y facturas.']],
  invite: 'Invitar a alguien', inviteTitle: 'Invitar a alguien', inviteBody: 'Recibirá un correo con un enlace para unirse a este espacio.', send: 'Enviar invitación', cancel: 'Cancelar', close: 'Cerrar',
  deleteProject: 'Eliminar proyecto', deleteTitle: '¿Eliminar este proyecto?', deleteBody: 'Sus archivos e historial se eliminan para todos. No se puede deshacer.',
  tooltip: 'Copia el enlace a esta página', hoverMe: 'Compartir',
  uploading: 'Subiendo archivos',
}

export const copy = (lang: Lang) => (lang === 'es' ? es : en)
