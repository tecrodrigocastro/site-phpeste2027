import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('about', () => {
  test('shows the story and the two external links', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    const section = page.locator('#sobre')
    await expect(section.getByRole('heading', { level: 2 })).toContainText('novos horizontes')
    await expect(section).toContainText('em 2015')
    await expect(section).toContainText('11 anos')
    await expect(section.getByRole('link', { name: 'Conheça o PHP-PB' })).toHaveAttribute('href', 'https://php-pb.net')
    await expect(section.getByRole('link', { name: 'Conheça o PHPeste' })).toHaveAttribute('href', 'https://phpeste.dev')
  })

  test('the "Sobre" nav link scrolls to the section', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Sobre' }).click()
    await expect(page).toHaveURL(/#sobre$/)
    await expect(page.locator('#sobre')).toBeInViewport()
  })
})
