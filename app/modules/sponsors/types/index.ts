export interface Sponsor {
  id: string
  name: string
  logo: string
  url?: string
}

// Um espaço na grade: ou um patrocinador confirmado ou um espaço reservado.
export type SponsorSlot =
  | { kind: 'sponsor'; sponsor: Sponsor }
  | { kind: 'placeholder'; id: string }
