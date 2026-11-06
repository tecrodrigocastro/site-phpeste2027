import { computed, ref } from 'vue'
import notifyService from '../services/notifyService'
import { NotifyError } from '../services/notifyError'
import locale from '../locales/pt-br'
import type { NotifyStatus } from '../types'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(email: string): string | null {
  if (!email) return locale.emailRequired
  return EMAIL_PATTERN.test(email) ? null : locale.emailInvalid
}

function mapError(error: unknown): string {
  if (!(error instanceof NotifyError)) return locale.genericError
  if (error.statusCode === 429) return locale.tooManyAttempts
  if (error.statusCode === 422 && error.fieldErrors) {
    return Object.values(error.fieldErrors)[0]?.[0] ?? locale.genericError
  }
  return locale.genericError
}

// Estado do formulário "Quero ser avisado": local da tela, por isso fica num
// composable do módulo e não num store.
export function useNotify() {
  const email = ref('')
  const status = ref<NotifyStatus>('idle')
  const errorMessage = ref<string | null>(null)

  const isSubmitting = computed(() => status.value === 'submitting')
  const isSuccess = computed(() => status.value === 'success')

  async function submit(): Promise<boolean> {
    const value = email.value.trim()
    const invalid = validate(value)
    if (invalid) {
      status.value = 'error'
      errorMessage.value = invalid
      return false
    }

    status.value = 'submitting'
    errorMessage.value = null

    try {
      await notifyService.subscribe({ email: value })
      status.value = 'success'
      email.value = ''
      return true
    } catch (error) {
      status.value = 'error'
      errorMessage.value = mapError(error)
      return false
    }
  }

  return { email, status, errorMessage, isSubmitting, isSuccess, submit }
}
