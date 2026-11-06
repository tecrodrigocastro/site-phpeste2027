export interface NotifyPayload {
  email: string
}

export type NotifyStatus = 'idle' | 'submitting' | 'success' | 'error'
