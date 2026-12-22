import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('venue', () => {
  test('shows the event dates and city', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    const section = page.locator('#local')
    await expect(section.getByRole('heading', { level: 2 })).toContainText('sol nasce primeiro')
    await expect(section.getByText('08 e 09 de outubro')).toBeVisible()
    await expect(section.getByText('UNIESP - Centro Universitário')).toBeVisible()
    await expect(section.getByRole('img', { name: /Letreiro de João Pessoa/ })).toBeVisible()
  })

  test('the "Local" nav link scrolls to the section', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Local' }).click()
    await expect(page).toHaveURL(/#local$/)
    await expect(page.locator('#local')).toBeInViewport()
  })
})
