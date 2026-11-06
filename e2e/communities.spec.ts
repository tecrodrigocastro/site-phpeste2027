import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('communities', () => {
  test('shows all 15 partner communities with loaded logos', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    const section = page.locator('#comunidades')
    await expect(section.getByRole('heading', { level: 2 })).toContainText('comunidades')
    await expect(section.getByRole('listitem')).toHaveCount(15)
    await section.scrollIntoViewIfNeeded()
    // Os logos usam loading="lazy": espera o navegador terminar de carregar todos.
    await expect
      .poll(() =>
        section.locator('img').evaluateAll((imgs) =>
          (imgs as HTMLImageElement[]).filter((i) => !i.complete || i.naturalWidth === 0).length))
      .toBe(0)
    await expect(section.getByText('Anfitriã 2027')).toBeVisible()
  })
})
