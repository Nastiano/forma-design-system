import { expect, test, type Page } from '@playwright/test'

function trackErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  return errors
}
const fits = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width)

test('overview, tokens and every component page load without errors and fit', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1, name: 'Forma' })).toBeVisible()
  await fits(page)
  await page.screenshot({ path: `test-results/screens/${test.info().project.name}-overview.png`, fullPage: true })
  for (const slug of ['button', 'icon-button', 'text-field', 'textarea', 'select', 'checkbox', 'switch', 'radio-group', 'badge', 'alert', 'card', 'tabs', 'dialog', 'tooltip', 'progress']) {
    await page.goto(`./#/components/${slug}`)
    await expect(page.getByTestId('stage')).toBeVisible()
    await fits(page)
  }
  await page.goto('./#/tokens')
  await expect(page.getByTestId('token')).toHaveCount(10)
  await fits(page)
  expect(errors).toEqual([])
})

test('dark theme persists and the dialog works with the keyboard', async ({ page }) => {
  await page.goto('./#/components/dialog')
  await page.getByText('Dark', { exact: true }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.screenshot({ path: `test-results/screens/${test.info().project.name}-dialog-dark.png`, fullPage: true })
  const opener = page.getByTestId('stage').getByRole('button', { name: 'Invite a teammate' })
  await opener.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog', { name: 'Invite a teammate' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(opener).toBeFocused()
})

test('copy button puts the code on the clipboard', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'clipboard permissions')
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('./#/components/badge')
  await page.getByRole('button', { name: 'Copy code' }).click()
  await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('<Badge tone="success">Paid</Badge>')
})

test('Spanish interface', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'ES', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Principios' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
})
