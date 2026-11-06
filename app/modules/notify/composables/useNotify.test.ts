import { beforeEach, describe, expect, it, vi } from 'vitest'
import notifyService from '../services/notifyService'
import { NotifyError } from '../services/notifyError'
import { useNotify } from './useNotify'

vi.mock('../services/notifyService', () => ({ default: { subscribe: vi.fn() } }))

beforeEach(() => vi.clearAllMocks())

describe('useNotify', () => {
  it('starts idle with no error', () => {
    const { status, errorMessage, isSubmitting } = useNotify()
    expect(status.value).toBe('idle')
    expect(errorMessage.value).toBeNull()
    expect(isSubmitting.value).toBe(false)
  })

  it('rejects an empty e-mail without calling the service', async () => {
    const { submit, errorMessage } = useNotify()
    expect(await submit()).toBe(false)
    expect(errorMessage.value).toBe('Informe seu e-mail.')
    expect(notifyService.subscribe).not.toHaveBeenCalled()
  })

  it('rejects a malformed e-mail', async () => {
    const { submit, email, errorMessage } = useNotify()
    email.value = 'nao-e-email'
    expect(await submit()).toBe(false)
    expect(errorMessage.value).toBe('Esse e-mail não parece válido.')
  })

  it('subscribes a valid e-mail, trims it and clears the field', async () => {
    vi.mocked(notifyService.subscribe).mockResolvedValueOnce(undefined)
    const { submit, email, isSuccess, errorMessage } = useNotify()
    email.value = '  ada@example.com '
    expect(await submit()).toBe(true)
    expect(notifyService.subscribe).toHaveBeenCalledWith({ email: 'ada@example.com' })
    expect(isSuccess.value).toBe(true)
    expect(email.value).toBe('')
    expect(errorMessage.value).toBeNull()
  })

  it('maps 429 and 422 to the module vocabulary', async () => {
    const { submit, email, errorMessage } = useNotify()
    email.value = 'ada@example.com'

    vi.mocked(notifyService.subscribe).mockRejectedValueOnce(new NotifyError('x', 429))
    await submit()
    expect(errorMessage.value).toBe('Muitas tentativas seguidas. Espere um pouco e tente de novo.')

    vi.mocked(notifyService.subscribe).mockRejectedValueOnce(
      new NotifyError('x', 422, { email: ['Este e-mail já está na lista.'] }),
    )
    await submit()
    expect(errorMessage.value).toBe('Este e-mail já está na lista.')
  })

  it('falls back to the generic message for any other failure', async () => {
    vi.mocked(notifyService.subscribe).mockRejectedValueOnce(new NotifyError('x', 500))
    const { submit, email, errorMessage } = useNotify()
    email.value = 'ada@example.com'
    await submit()
    expect(errorMessage.value).toBe('Não deu para cadastrar agora. Tente de novo em instantes.')
  })
})
