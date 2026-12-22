import type { ScheduleStep } from '../types'
import { useLocale } from '@/application/shared/composables/useLocale'

// Etapas até o evento. Cada uma corresponde a um módulo da PHPeste Platform
// (Waitlist → Cfp → Program → Ticketing); hoje só a lista de interesse está
// aberta. Quando uma etapa abrir, basta trocar o status dela aqui.
export function useScheduleSteps() {
  const locale = useLocale('schedule')
  const steps: ScheduleStep[] = [
    { number: 1, title: locale.interestTitle, description: locale.interestText, status: 'open', statusLabel: locale.statusOpen },
    { number: 2, title: locale.cfpTitle, description: locale.cfpText, status: 'upcoming', statusLabel: locale.statusUpcoming },
    { number: 3, title: locale.programTitle, description: locale.programText, status: 'upcoming', statusLabel: locale.statusUpcoming },
    { number: 4, title: locale.ticketsTitle, description: locale.ticketsText, status: 'upcoming', statusLabel: locale.statusUpcoming },
  ]

  return { steps }
}
