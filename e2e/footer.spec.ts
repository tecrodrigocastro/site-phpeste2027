import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('footer', () => {
  test('shows socials and links to the community site, with no e-mail placeholder', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    const footer = page.locator('footer#contato')
    await expect(footer.getByRole('link', { name: 'GitHub da PHP-PB' })).toHaveAttribute('href', 'https://github.com/php-pb')
    await expect(footer.getByRole('link', { name: 'php-pb.net' })).toHaveAttribute('href', 'https://php-pb.net')
    await expect(footer.getByText('© 2027 PHPeste')).toBeVisible()
    await expect(footer.getByText(/E-MAIL/i)).toHaveCount(0)
  })

  test('footer navigation scrolls to the FAQ', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await page.locator('footer#contato').getByRole('link', { name: 'FAQ' }).click()
    await expect(page).toHaveURL(/#faq$/)
  })
})
