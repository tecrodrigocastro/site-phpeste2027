export interface Community {
  id: string
  name: string
  logo: string
  // Comunidade anfitriã da edição (ganha etiqueta e sombra amarela).
  host?: boolean
}
