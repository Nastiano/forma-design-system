import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { Button, Dialog, Progress, Switch, Tabs, TextField, Tooltip } from '../../src/forma/index.tsx'
import { Root } from '../../src/Root.tsx'

describe('Forma components', () => {
  it('Tabs: arrow keys, Home and End move focus and selection', async () => {
    const user = userEvent.setup()
    render(<Tabs label="Account" tabs={[{ id: 'a', label: 'One', content: 'First' }, { id: 'b', label: 'Two', content: 'Second' }, { id: 'c', label: 'Three', content: 'Third' }]} />)
    await user.tab()
    expect(screen.getByRole('tab', { name: 'One' })).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Second')
    await user.keyboard('{End}')
    expect(screen.getByRole('tab', { name: 'Three' })).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'One' })).toHaveFocus()
  })

  it('TextField links hint and error; Tooltip describes its trigger', async () => {
    const user = userEvent.setup()
    render(
      <>
        <TextField label="Email" hint="For receipts" error="Enter an email" />
        <Tooltip text="Copies the link">
          <Button>Share</Button>
        </Tooltip>
      </>,
    )
    const input = screen.getByLabelText('Email')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Enter an email')
    await user.hover(screen.getByRole('button', { name: 'Share' }))
    expect(screen.getByRole('button', { name: 'Share' })).toHaveAccessibleDescription('Copies the link')
  })

  it('Switch toggles; Progress reports its value; Dialog opens and closes', async () => {
    const user = userEvent.setup()
    function Demo() {
      const [on, setOn] = useState(false)
      const [open, setOpen] = useState(false)
      return (
        <>
          <Switch label="Alerts" checked={on} onChange={setOn} />
          <Progress label="Upload" value={40} />
          <Button onClick={() => setOpen(true)}>Open</Button>
          <Dialog open={open} onClose={() => setOpen(false)} title="Invite">
            Body
          </Dialog>
        </>
      )
    }
    render(<Demo />)
    await user.click(screen.getByRole('switch', { name: 'Alerts' }))
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('progressbar', { name: 'Upload' })).toHaveValue(40)
    await user.click(screen.getByRole('button', { name: 'Open' }))
    const dialog = screen.getByRole('dialog', { name: 'Invite' })
    await user.click(within(dialog).getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

describe('Docs site', () => {
  it('lists fifteen components and switches theme', async () => {
    const user = userEvent.setup()
    render(<Root />)
    expect(screen.getAllByRole('link', { name: /^(Button|IconButton|TextField|Textarea|Select|Checkbox|Switch|RadioGroup|Badge|Alert|Card|Tabs|Dialog|Tooltip|Progress)$/ }).length).toBeGreaterThanOrEqual(15)
    await user.click(screen.getByRole('radio', { name: 'Dark' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('a component page updates its code from the options', async () => {
    const user = userEvent.setup()
    window.location.hash = '#/components/button'
    render(<Root />)
    expect(await screen.findByRole('heading', { level: 1, name: 'Button' })).toBeTruthy()
    expect(screen.getByText('<Button>Save changes</Button>')).toBeTruthy()
    await user.selectOptions(screen.getByLabelText('variant'), 'secondary')
    expect(screen.getByText('<Button variant="secondary">Save changes</Button>')).toBeTruthy()
    window.location.hash = ''
  })
})
