import type { Speaker } from '../types'
import locale from '../locales/pt-br'

// Enquanto as pessoas palestrantes não são divulgadas, a seção mostra 4 cartões
// de placeholder. Quando o módulo Cfp/Program da PHPeste Platform expuser a
// lista, é aqui (e num speakersService) que ela passa a ser carregada.
export function useSpeakers() {
  const backgrounds = ['#8DD0F3', '#F5B826', '#E8F4FC', '#8DD0F3']

  const speakers: Speaker[] = backgrounds.map((background, index) => ({
    id: index + 1,
    name: locale.placeholderName,
    role: locale.placeholderRole,
    background,
  }))

  return { speakers }
}
