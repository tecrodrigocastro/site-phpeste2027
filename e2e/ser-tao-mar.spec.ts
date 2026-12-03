import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('faixa SER TÃO MAR', () => {
  test('shows the stacked lettering between Sobre and Palestrantes', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    const band = page.getByLabel('Sertão e mar: o Nordeste inteiro no PHPeste')
    await band.scrollIntoViewIfNeeded()
    await expect(band).toBeVisible()
    await expect(band.locator('.stm__line')).toHaveText(['SER', 'TÃO', 'MAR'])
  })

  test('keeps the lettering readable in the Sertão theme', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'sertao'))
    const band = page.getByLabel('Sertão e mar: o Nordeste inteiro no PHPeste')
    await band.scrollIntoViewIfNeeded()
    await expect(band.locator('.stm__line').last()).toBeVisible()
  })
})
