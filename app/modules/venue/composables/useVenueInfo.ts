import locale from '../locales/pt-br'

// Datas do evento (8 e 9 de outubro de 2027) e cidade. O local exato ainda não
// foi definido — quando for, basta trocar `placeSubtitle` no locale.
export function useVenueInfo() {
  return {
    date: { title: locale.dateTitle, subtitle: locale.dateSubtitle },
    place: { title: locale.placeTitle, subtitle: locale.placeSubtitle },
  }
}
