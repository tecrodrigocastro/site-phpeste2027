import type { Speaker } from '../types'
import { useLocale } from '@/application/shared/composables/useLocale'

// Enquanto as pessoas palestrantes não são divulgadas, a seção mostra 4 cartões
// de placeholder. Quando o módulo Cfp/Program da PHPeste Platform expuser a
// lista, é aqui (e num speakersService) que ela passa a ser carregada.
export function useSpeakers() {
  const locale = useLocale('speakers')
  const backgrounds = ['var(--c-sky)', 'var(--c-accent)', 'var(--c-tint)', 'var(--c-sky)']

  const speakers: Speaker[] = backgrounds.map((background, index) => ({
    id: index + 1,
    name: locale.placeholderName,
    role: locale.placeholderRole,
    background,
  }))

  return { speakers }
}
