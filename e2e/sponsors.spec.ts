import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('sponsors', () => {
  test('shows the sponsorship call and the reserved slots', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    const section = page.locator('#patrocinio')
    await expect(section.getByRole('heading', { level: 2 })).toContainText('Apoie quem faz a comunidade')
    await expect(section.getByRole('link', { name: 'Quero patrocinar' })).toBeVisible()
    await expect(section.getByRole('listitem')).toHaveCount(4)
  })

  test('the "Patrocínio" nav link scrolls to the section', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Patrocínio' }).click()
    await expect(page).toHaveURL(/#patrocinio$/)
    await expect(page.locator('#patrocinio')).toBeInViewport()
  })
})
