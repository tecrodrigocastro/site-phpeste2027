import ptBr from '@/application/locales/pt-br'
import en from '@/application/locales/en'

export type Lang = 'pt-br' | 'en'

// O `login` é do template e não tem versão em inglês: fica fora do catálogo do site.
export type SiteLocales = Omit<typeof ptBr, 'login'>

const catalogs: Record<Lang, SiteLocales> = { 'pt-br': ptBr, en }

// Idioma pela rota: `/en` e `/en/...` são inglês, o resto é pt-br. Rota, e não
// estado, porque cada idioma é uma página estática própria (SEO, links diretos).
export function langFromPath(path: string): Lang {
  return path === '/en' || path.startsWith('/en/') ? 'en' : 'pt-br'
}

export function useLang(): Lang {
  return langFromPath(useRoute().path)
}

// Textos de um módulo no idioma da página. Chame no setup (ou dentro de um
// composable chamado no setup): `const locale = useLocale('hero')`.
// As duas páginas são componentes diferentes, então trocar de idioma remonta
// a árvore e o objeto é sempre o do idioma atual.
export function useLocale<K extends keyof SiteLocales>(key: K): SiteLocales[K] {
  return catalogs[useLang()][key]
}
