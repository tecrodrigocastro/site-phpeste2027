import { test, expect } from '@nuxt/test-utils/playwright'

const tip = (page: import('@playwright/test').Page) => page.getByRole('tooltip')

test.describe('dicas culturais', () => {
  test('hovering the farol in the hero shows its explanation, and leaving hides it', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    const farol = page.locator('.hill:visible').getByRole('button', { name: /Farol do Cabo Branco/ })
    await farol.hover()
    await expect(tip(page)).toBeVisible()
    await expect(tip(page)).toContainText('1972')
    await page.mouse.move(5, 5)
    await expect(tip(page)).toBeHidden()
  })

  test('hovering the sun explains the easternmost point of the Americas', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    await page.locator('.scene').getByRole('button', { name: /primeiro sol das Américas/ }).first().hover()
    await expect(tip(page)).toContainText('Ponta do Seixas')
  })

  test('the tile strip explains azulejos in Litoral and renda in Sertão', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    const strip = page.locator('.tile-divider').first()
    await strip.scrollIntoViewIfNeeded()
    await strip.getByRole('button', { name: /Azulejos de Portugal/ }).hover()
    await expect(tip(page)).toContainText('Portugal')

    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'sertao'))
    await page.mouse.move(5, 5)
    await expect(tip(page)).toBeHidden()
    await strip.getByRole('button', { name: /Renda renascença/ }).hover()
    await expect(tip(page)).toContainText('Cariri')
  })

  test('the Sertão cactus explains the mandacaru', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'sertao'))
    await page.getByRole('button', { name: /Mandacaru/ }).hover()
    await expect(tip(page)).toContainText('caatinga')
  })

  test('works from the keyboard: focus opens, Escape closes', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    const farol = page.locator('.hill:visible').getByRole('button', { name: /Farol do Cabo Branco/ })
    await farol.focus()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Shift+Tab')
    await expect(tip(page)).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(tip(page)).toBeHidden()
  })

  test('tapping on a touch screen opens and a second tap closes', async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 800 } })
    const page = await ctx.newPage()
    await page.goto(baseURL ?? '/', { waitUntil: 'networkidle' })
    const farol = page.locator('.hill:visible').getByRole('button', { name: /Farol do Cabo Branco/ })
    await farol.tap()
    await expect(tip(page)).toContainText('Farol do Cabo Branco')
    await farol.tap()
    await expect(tip(page)).toBeHidden()
    await ctx.close()
  })
})
