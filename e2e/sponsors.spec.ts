import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('sponsors', () => {
  test('shows the sponsorship call and the reserved slots', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    const section = page.locator('#patrocinio')
    await expect(section.getByRole('heading', { level: 2 })).toContainText('Apoie quem faz a comunidade')
    await expect(section.getByRole('link', { name: 'Quero patrocinar' })).toBeVisible()
    await expect(section.getByRole('listitem')).toHaveCount(4)
    await expect(section.getByText('A logo da sua empresa aqui').first()).toBeVisible()
  })

  test('the sponsor button opens WhatsApp', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    const cta = page.locator('#patrocinio').getByRole('link', { name: 'Quero patrocinar' })
    await expect(cta).toHaveAttribute('href', /^https:\/\/wa\.me\/5585991390717/)
    await expect(cta).toHaveAttribute('target', '_blank')
  })

  test('the "Patrocínio" nav link scrolls to the section', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Patrocínio' }).click()
    await expect(page).toHaveURL(/#patrocinio$/)
    await expect(page.locator('#patrocinio')).toBeInViewport()
  })
})
