import { describe, expect, it, vi } from 'vitest'
import { httpClient, HttpClientError } from '@/infrastructure/http/HttpClient'
import notifyService from './notifyService'
import { NotifyError } from './notifyError'

vi.mock('@/infrastructure/http/HttpClient', () => ({
  httpClient: { post: vi.fn() },
  HttpClientError: class extends Error {
    statusCode: number | null
    fieldErrors: Record<string, string[]> | null

    constructor(message: string, statusCode: number | null = null, fieldErrors: Record<string, string[]> | null = null) {
      super(message)
      this.statusCode = statusCode
      this.fieldErrors = fieldErrors
    }
  },
}))

describe('notifyService.subscribe', () => {
  it('posts the e-mail to /waitlist', async () => {
    vi.mocked(httpClient.post).mockResolvedValueOnce(null)

    await notifyService.subscribe({ email: 'ada@example.com' })

    expect(httpClient.post).toHaveBeenCalledWith('/waitlist', { body: { email: 'ada@example.com' } })
  })

  it('wraps an HttpClientError into a NotifyError with status and field errors', async () => {
    vi.mocked(httpClient.post).mockRejectedValue(
      new HttpClientError('Invalid', 422, { email: ['O e-mail é inválido.'] }),
    )

    const error = await notifyService.subscribe({ email: 'x' }).catch((e) => e)

    expect(error).toBeInstanceOf(NotifyError)
    expect(error.statusCode).toBe(422)
    expect(error.fieldErrors).toEqual({ email: ['O e-mail é inválido.'] })
  })

  it('wraps unknown failures into a generic NotifyError', async () => {
    vi.mocked(httpClient.post).mockRejectedValue(new Error('boom'))

    const error = await notifyService.subscribe({ email: 'a@b.co' }).catch((e) => e)

    expect(error).toBeInstanceOf(NotifyError)
    expect(error.statusCode).toBeNull()
  })
})
