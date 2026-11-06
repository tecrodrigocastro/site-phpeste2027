import { test, expect } from '@nuxt/test-utils/playwright'

const group = (page: import('@playwright/test').Page) => page.getByRole('group', { name: 'Tema do site' })

test.describe('theme switcher', () => {
  test('starts in Litoral and swaps to Sertão instantly', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    const html = page.locator('html')
    await expect(html).not.toHaveAttribute('data-theme', 'sertao')
    await expect(group(page).getByRole('button', { name: 'Litoral' })).toHaveAttribute('aria-pressed', 'true')

    const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor)
    const litoralBg = await bg()
    await group(page).getByRole('button', { name: 'Sertão' }).click()
    await expect(html).toHaveAttribute('data-theme', 'sertao')
    await expect(group(page).getByRole('button', { name: 'Sertão' })).toHaveAttribute('aria-pressed', 'true')
    expect(await bg()).not.toBe(litoralBg)
  })

  test('shows each theme\'s own illustration and hides the other', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    const sun3 = page.locator('#topo .only-sertao').first()
    const sea = page.locator('#topo .only-litoral').first()
    await expect(sea).toBeVisible()
    await expect(sun3).toBeHidden()
    await group(page).getByRole('button', { name: 'Sertão' }).click()
    await expect(sun3).toBeVisible()
    await expect(sea).toBeHidden()
  })

  test('remembers the choice after a reload, with no flash of the other theme', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await group(page).getByRole('button', { name: 'Sertão' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'sertao')
    await page.reload({ waitUntil: 'domcontentloaded' })
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'sertao')
    await expect(group(page).getByRole('button', { name: 'Sertão' })).toHaveAttribute('aria-pressed', 'true')
    await group(page).getByRole('button', { name: 'Litoral' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'litoral')
  })

  test('is reachable on mobile', async ({ page, goto }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await goto('/', { waitUntil: 'hydration' })
    await expect(group(page)).toBeVisible()
    await group(page).getByRole('button', { name: 'Sertão' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'sertao')
  })

  test('downloads the Sertão fonts only on the first switch', async ({ page, goto }) => {
    const fontRequests: string[] = []
    page.on('request', (r) => {
      if (/rubik-dirt|lexend/i.test(r.url())) fontRequests.push(r.url())
    })
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await page.waitForTimeout(500)
    expect(fontRequests).toHaveLength(0)
    await group(page).getByRole('button', { name: 'Sertão' }).click()
    await expect.poll(() => fontRequests.length).toBeGreaterThan(0)
  })

  test('animates the swap with a view transition and ends in the new theme', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await group(page).getByRole('button', { name: 'Sertão' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'sertao')
    // depois da animação não sobra nenhuma transição pendente
    await expect.poll(() => page.evaluate(() => document.getAnimations().some((a) => String(a.effect && (a.effect as KeyframeEffect).pseudoElement).includes('view-transition')))).toBe(false)
  })

  test('swaps instantly when the user prefers reduced motion', async ({ page, goto }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await group(page).getByRole('button', { name: 'Sertão' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'sertao')
  })
})
