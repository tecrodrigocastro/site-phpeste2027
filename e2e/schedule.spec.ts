import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('schedule', () => {
  test('shows the four steps leading to the event', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    const section = page.locator('#programacao')
    await expect(section.getByRole('heading', { level: 2 })).toContainText('A maré está subindo')
    await expect(section.getByRole('listitem')).toHaveCount(4)
    await expect(section.getByText('Aberta', { exact: true })).toBeVisible()
    await expect(section.getByText('Data a definir', { exact: true })).toHaveCount(3)
  })

  test('the "Programação" nav link scrolls to the section', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Programação' }).click()
    await expect(page).toHaveURL(/#programacao$/)
    await expect(page.locator('#programacao')).toBeInViewport()
  })
})
