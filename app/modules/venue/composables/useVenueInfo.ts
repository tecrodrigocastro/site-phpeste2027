import { useLocale } from '@/application/shared/composables/useLocale'

// Datas do evento (8 e 9 de outubro de 2027) e cidade. O local exato ainda não
// foi definido — quando for, basta trocar `placeSubtitle` no locale.
export function useVenueInfo() {
  const locale = useLocale('venue')
  return {
    date: { title: locale.dateTitle, subtitle: locale.dateSubtitle },
    place: { title: locale.placeTitle, subtitle: locale.placeSubtitle },
  }
}
