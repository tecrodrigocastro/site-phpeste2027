import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('speakers', () => {
  test('shows the placeholder speakers section', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    const section = page.locator('#palestrantes')
    await expect(section.getByRole('heading', { level: 2 })).toContainText('grandes histórias')
    await expect(section.locator('article')).toHaveCount(4)
    await expect(section.getByRole('link', { name: 'Quero ser avisado' })).toBeVisible()
  })

  test('the "Palestrantes" nav link scrolls to the section', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Palestrantes' }).click()
    await expect(page).toHaveURL(/#palestrantes$/)
    await expect(page.locator('#palestrantes')).toBeInViewport()
  })
})
