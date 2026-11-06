import { httpClient, HttpClientError } from '@/infrastructure/http/HttpClient'
import { NotifyError } from './notifyError'
import type { NotifyPayload } from '../types'

// Lista de interesse (waitlist) da PHPeste Platform. Ajustar se o endpoint
// real do módulo Waitlist/Notify for diferente.
const WAITLIST_URL = '/waitlist'

function handleError(error: unknown): never {
  if (error instanceof HttpClientError) {
    throw new NotifyError(error.message, error.statusCode, error.fieldErrors)
  }

  throw new NotifyError('Could not subscribe right now. Please try again.')
}

// Só fala com o backend — sem traduzir a resposta (isso é do composable).
export default {
  async subscribe(payload: NotifyPayload): Promise<void> {
    try {
      await httpClient.post<unknown>(WAITLIST_URL, { body: { email: payload.email } })
    } catch (error) {
      handleError(error)
    }
  },
}
