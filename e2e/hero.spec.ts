import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('hero', () => {
  test('renders the landing hero on desktop', async ({ page, goto }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await goto('/', { waitUntil: 'hydration' })
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Tecnologia também tem')
    await expect(page.getByRole('navigation', { name: 'Principal' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Conheça o evento' })).toBeVisible()
    await expect(page.locator('#topo').getByRole('img', { name: /marco arquitetônico/ })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Abrir menu' })).toBeHidden()
  })

  test('shows the burger menu on mobile and toggles it', async ({ page, goto }) => {
    await page.setViewportSize({ width: 390, height: 800 })
    await goto('/', { waitUntil: 'hydration' })
    await expect(page.getByRole('navigation', { name: 'Principal' })).toBeHidden()
    await page.getByRole('button', { name: 'Abrir menu' }).click()
    await expect(page.getByRole('navigation', { name: 'Menu móvel' })).toBeVisible()
    await page.getByRole('button', { name: 'Fechar menu' }).click()
    await expect(page.getByRole('navigation', { name: 'Menu móvel' })).toBeHidden()
  })
})
