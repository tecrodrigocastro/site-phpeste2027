import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('faq', () => {
  test('expands a question to show its answer', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    const section = page.locator('#faq')
    await expect(section.locator('details')).toHaveCount(5)
    const answer = section.getByText('nos dias 8 e 9 de outubro de 2027')
    await expect(answer).toBeHidden()
    await section.getByText('Quando e onde será o PHPeste 2027?').click()
    await expect(answer).toBeVisible()
  })

  test('the "FAQ" nav link scrolls to the section', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'FAQ' }).click()
    await expect(page).toHaveURL(/#faq$/)
    await expect(page.locator('#faq')).toBeInViewport()
  })
})
