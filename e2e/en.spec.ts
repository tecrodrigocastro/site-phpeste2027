import { test, expect } from '@nuxt/test-utils/playwright'

test.describe('versão em inglês (/en)', () => {
  test('renders the English page with lang, title and hreflang alternates', async ({ page, goto }) => {
    await goto('/en', { waitUntil: 'hydration' })
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page).toHaveTitle(/biggest developer conference in Northeast Brazil/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('technology')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/en$/)
    await expect(page.locator('link[rel="alternate"][hreflang="pt-BR"]')).toHaveAttribute('href', /\/$/)
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en$/)
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US')
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-phpeste-2027-en\.png$/)
  })

  test('translates every section, with no Portuguese left in the visible copy', async ({ page, goto }) => {
    await goto('/en', { waitUntil: 'hydration' })
    // innerText aplica o text-transform do CSS (caixa alta): compara em minúsculas.
    const text = (await page.locator('body').innerText()).toLowerCase()
    for (const english of ['About the event', 'Speakers', 'Schedule', 'Sponsorship', 'Frequently', 'Notify me']) {
      expect(text).toContain(english.toLowerCase())
    }
    for (const portuguese of ['Quero ser avisado', 'Palestrantes', 'Programação', 'Perguntas', 'Patrocínio']) {
      expect(text).not.toContain(portuguese.toLowerCase())
    }
  })

  test('the pt-BR home stays in Portuguese', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/$/)
    await expect(page.getByRole('link', { name: 'Português' })).toHaveAttribute('aria-current', 'page')
  })

  test('the language switcher goes between / and /en', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    await page.getByRole('group', { name: 'Idioma' }).getByRole('link', { name: 'English' }).click()
    await expect(page).toHaveURL(/\/en$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    const toggle = page.getByRole('group', { name: 'Language' })
    await expect(toggle.getByRole('link', { name: 'English' })).toHaveAttribute('aria-current', 'page')

    await toggle.getByRole('link', { name: 'Português' }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  })

  test('the culture hint balloon speaks English on /en', async ({ page, goto }) => {
    await goto('/en', { waitUntil: 'hydration' })
    await page.locator('.hill:visible').getByRole('button', { name: /Cabo Branco Lighthouse/ }).hover()
    const tip = page.getByRole('tooltip')
    await expect(tip).toBeVisible()
    await expect(tip).toContainText('Opened in 1972')
  })

  test('the interest form shows English validation messages', async ({ page, goto }) => {
    await goto('/en', { waitUntil: 'hydration' })
    await page.getByRole('button', { name: 'Notify me' }).last().click()
    await expect(page.getByText('Enter your e-mail.')).toBeVisible()
  })

  test('the theme switch still works on /en', async ({ page, goto }) => {
    await goto('/en', { waitUntil: 'hydration' })
    await page.getByRole('group', { name: 'Site theme' }).getByRole('button', { name: 'Sertão' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'sertao')
  })
})
