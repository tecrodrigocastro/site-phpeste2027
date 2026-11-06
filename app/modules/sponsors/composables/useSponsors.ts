import type { Sponsor, SponsorSlot } from '../types'

const PLACEHOLDER_COUNT = 4

// Enquanto não há patrocinadores confirmados, a grade mostra 4 espaços
// reservados. Quando o módulo Sponsors da PHPeste Platform expuser a lista,
// é aqui (e num sponsorsService) que ela passa a ser carregada.
export function useSponsors() {
  const sponsors: Sponsor[] = []

  const slots: SponsorSlot[] =
    sponsors.length > 0
      ? sponsors.map((sponsor) => ({ kind: 'sponsor', sponsor }))
      : Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => ({
          kind: 'placeholder',
          id: `placeholder-${index + 1}`,
        }))

  return { sponsors, slots }
}
