import { Bell, Download, Settings, Trash2 } from 'lucide-react'
import { useState } from 'react'
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Dialog,
  IconButton,
  Progress,
  RadioGroup,
  Select,
  Switch,
  Tabs,
  Textarea,
  TextField,
  Tooltip,
  type ButtonVariant,
  type Size,
  type Tone,
} from '../forma/index.tsx'
import type { Lang } from '../lib/i18n.ts'
import { copy } from './copy.ts'

export type Values = Record<string, string | boolean>
export interface PreviewProps {
  v: Values
  lang: Lang
}

const s = (v: Values, k: string) => String(v[k])
const b = (v: Values, k: string) => v[k] === true

export function ButtonPreview({ v, lang }: PreviewProps) {
  return (
    <Button variant={s(v, 'variant') as ButtonVariant} size={s(v, 'size') as Size} loading={b(v, 'loading')} disabled={b(v, 'disabled')}>
      {copy(lang).save}
    </Button>
  )
}

export function IconButtonPreview({ v, lang }: PreviewProps) {
  const icon = { settings: <Settings className="size-5" aria-hidden />, bell: <Bell className="size-5" aria-hidden />, trash: <Trash2 className="size-5" aria-hidden /> }[s(v, 'icon')]
  const label = { settings: copy(lang).settings, bell: copy(lang).notifications, trash: copy(lang).delete }[s(v, 'icon')]!
  return <IconButton label={label} icon={icon} variant={s(v, 'variant') as ButtonVariant} size={s(v, 'size') as Size} />
}

export function TextFieldPreview({ v, lang }: PreviewProps) {
  const t = copy(lang)
  return (
    <div className="w-full max-w-sm">
      <TextField
        label={t.email}
        type="email"
        placeholder="name@example.com"
        size={s(v, 'size') as Size}
        hint={b(v, 'hint') ? t.emailHint : undefined}
        error={b(v, 'error') ? t.emailError : undefined}
        required={b(v, 'required')}
        disabled={b(v, 'disabled')}
      />
    </div>
  )
}

export function TextareaPreview({ v, lang }: PreviewProps) {
  const t = copy(lang)
  return (
    <div className="w-full max-w-sm">
      <Textarea label={t.message} maxLength={b(v, 'counter') ? 140 : undefined} hint={t.messageHint} error={b(v, 'error') ? t.required : undefined} />
    </div>
  )
}

export function SelectPreview({ v, lang }: PreviewProps) {
  const t = copy(lang)
  return (
    <div className="w-full max-w-sm">
      <Select label={t.country} options={t.countries} error={b(v, 'error') ? t.required : undefined} disabled={b(v, 'disabled')} defaultValue="cl" />
    </div>
  )
}

export function CheckboxPreview({ v, lang }: PreviewProps) {
  const t = copy(lang)
  return <Checkbox label={t.terms} description={b(v, 'description') ? t.termsHint : undefined} disabled={b(v, 'disabled')} defaultChecked={b(v, 'checked')} />
}

export function SwitchPreview({ v, lang }: PreviewProps) {
  const [on, setOn] = useState(true)
  return <Switch label={copy(lang).emailAlerts} checked={on} onChange={setOn} disabled={b(v, 'disabled')} />
}

export function RadioGroupPreview({ v, lang }: PreviewProps) {
  const t = copy(lang)
  const [value, setValue] = useState('week')
  return <RadioGroup legend={t.frequency} options={t.frequencies} value={value} onChange={setValue} inline={s(v, 'layout') === 'inline'} />
}

export function BadgePreview({ v, lang }: PreviewProps) {
  const t = copy(lang)
  return (
    <div className="flex flex-wrap gap-2">
      <Badge tone={s(v, 'tone') as Tone}>{t.tones[s(v, 'tone') as Tone]}</Badge>
    </div>
  )
}

export function AlertPreview({ v, lang }: PreviewProps) {
  const t = copy(lang)
  const [open, setOpen] = useState(true)
  const tone = s(v, 'tone') as 'accent' | 'success' | 'warning' | 'danger'
  if (!open)
    return (
      <Button variant="secondary" onClick={() => setOpen(true)}>
        {t.showAgain}
      </Button>
    )
  return (
    <div className="w-full max-w-lg">
      <Alert tone={tone} title={t.alerts[tone][0]} onDismiss={b(v, 'dismissible') ? () => setOpen(false) : undefined} dismissLabel={t.dismiss}>
        {t.alerts[tone][1]}
      </Alert>
    </div>
  )
}

export function CardPreview({ v, lang }: PreviewProps) {
  const t = copy(lang)
  return (
    <div className="w-full max-w-sm">
      <Card
        title={t.cardTitle}
        elevated={b(v, 'elevated')}
        footer={
          b(v, 'footer') ? (
            <>
              <Button size="sm">{t.open}</Button>
              <Button size="sm" variant="ghost">
                <Download className="size-4" aria-hidden /> {t.download}
              </Button>
            </>
          ) : undefined
        }
      >
        {t.cardBody}
      </Card>
    </div>
  )
}

export function TabsPreview({ lang }: PreviewProps) {
  const t = copy(lang)
  return (
    <div className="w-full max-w-md">
      <Tabs label={t.account} tabs={t.tabs.map(([id, label, content]) => ({ id, label, content: <p>{content}</p> }))} />
    </div>
  )
}

export function DialogPreview({ v, lang }: PreviewProps) {
  const t = copy(lang)
  const [open, setOpen] = useState(false)
  const danger = s(v, 'kind') === 'destructive'
  return (
    <>
      <Button variant={danger ? 'danger' : 'primary'} onClick={() => setOpen(true)}>
        {danger ? t.deleteProject : t.invite}
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={danger ? t.deleteTitle : t.inviteTitle}
        closeLabel={t.close}
        actions={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              {t.cancel}
            </Button>
            <Button variant={danger ? 'danger' : 'primary'} onClick={() => setOpen(false)}>
              {danger ? t.delete : t.send}
            </Button>
          </>
        }
      >
        {danger ? t.deleteBody : t.inviteBody}
      </Dialog>
    </>
  )
}

export function TooltipPreview({ v, lang }: PreviewProps) {
  const t = copy(lang)
  return (
    <div className="py-8">
      <Tooltip text={t.tooltip} side={s(v, 'side') as 'top' | 'bottom'}>
        <Button variant="secondary">{t.hoverMe}</Button>
      </Tooltip>
    </div>
  )
}

export function ProgressPreview({ v, lang }: PreviewProps) {
  const t = copy(lang)
  const indeterminate = b(v, 'indeterminate')
  return (
    <div className="w-full max-w-sm">
      <Progress key={String(indeterminate)} label={t.uploading} value={indeterminate ? undefined : Number(s(v, 'value'))} tone={s(v, 'tone') as 'accent' | 'success' | 'danger'} />
    </div>
  )
}
