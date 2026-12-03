import type { FaqEntry } from '../types'
import { useLocale } from '@/application/shared/composables/useLocale'

export function useFaq() {
  const locale = useLocale('faq')
  const entries: FaqEntry[] = [
    { id: 'when-where', question: locale.whenWhereQuestion, answer: locale.whenWhereAnswer },
    { id: 'organizer', question: locale.organizerQuestion, answer: locale.organizerAnswer },
    { id: 'ticket', question: locale.ticketQuestion, answer: locale.ticketAnswer },
    { id: 'talk', question: locale.talkQuestion, answer: locale.talkAnswer },
    { id: 'sponsor', question: locale.sponsorQuestion, answer: locale.sponsorAnswer },
  ]

  return { entries }
}
