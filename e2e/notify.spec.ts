import { test, expect } from '@nuxt/test-utils/playwright'

const WAITLIST_API = '**/api/v1/waitlist'

test.describe('notify', () => {
  test('validates the e-mail before sending', async ({ page, goto }) => {
    await goto('/', { waitUntil: 'hydration' })
    const section = page.locator('#avise')
    await section.getByRole('button', { name: 'Quero ser avisado' }).click()
    await expect(section.getByRole('alert')).toHaveText('Informe seu e-mail.')
    await section.getByLabel('Seu melhor e-mail').fill('invalido')
    await section.getByRole('button', { name: 'Quero ser avisado' }).click()
    await expect(section.getByRole('alert')).toHaveText('Esse e-mail não parece válido.')
  })

  test('subscribes a valid e-mail and confirms', async ({ page, goto }) => {
    let body: unknown = null
    await page.route(WAITLIST_API, (route) => {
      body = route.request().postDataJSON()
      return route.fulfill({ status: 201, json: { ok: true } })
    })
    await goto('/', { waitUntil: 'hydration' })
    const section = page.locator('#avise')
    await section.getByLabel('Seu melhor e-mail').fill('ada@example.com')
    await section.getByRole('button', { name: 'Quero ser avisado' }).click()
    await expect(section.getByRole('status')).toContainText('Você está na lista')
    expect(body).toEqual({ email: 'ada@example.com' })
  })

  test('shows the server validation message on 422', async ({ page, goto }) => {
    await page.route(WAITLIST_API, (route) =>
      route.fulfill({ status: 422, json: { message: 'Invalid', errors: { email: ['Este e-mail já está na lista.'] } } }))
    await goto('/', { waitUntil: 'hydration' })
    const section = page.locator('#avise')
    await section.getByLabel('Seu melhor e-mail').fill('ada@example.com')
    await section.getByRole('button', { name: 'Quero ser avisado' }).click()
    await expect(section.getByRole('alert')).toHaveText('Este e-mail já está na lista.')
  })
})
