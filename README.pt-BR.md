# PHPeste 2027: site do evento

[English version](README.md)

Site do **PHPeste 2027**, a maior conferência de devs do Nordeste: **8 e 9 de outubro de 2027**, na UNIESP - Centro Universitário, em **João Pessoa (PB)**. Organização da comunidade [PHP-PB](https://php-pb.net).

**No ar:** <https://phpeste.php-pb.net> (português) · <https://phpeste.php-pb.net/en> (inglês)

É um site Nuxt estático, todo prerenderizado: landing page com a apresentação do evento, programação, palestrantes, chamada de patrocínio, comunidades parceiras, FAQ, local e uma lista de cadastro para novidades dos ingressos. Dois temas visuais (**Litoral** e **Sertão**) e dois idiomas (**pt-BR** e **inglês**).

## Stack

- [Nuxt 4](https://nuxt.com) + Vue 3 (`<script setup lang="ts">`), geração estática (`nuxt generate`)
- Tailwind CSS v4 + [DaisyUI](https://daisyui.com), design tokens em variáveis CSS
- Pinia (store de sessão herdada do template), ícones `@lucide/vue`
- Vitest (unitário/componente) + Playwright (ponta a ponta)

## Rodando localmente

```bash
npm install
npx playwright install chromium   # uma vez, só para os testes e2e
cp .env.example .env
npm run dev                       # http://localhost:3000
```

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor de desenvolvimento |
| `npm run generate` | build estático em `.output/public` (é isso que vai para o ar) |
| `npm run preview` | serve o build de produção |
| `npm test` | Vitest, rápido, um teste por camada de cada módulo |
| `npm run test:e2e` | Playwright num navegador real (sobe o próprio servidor Nuxt) |
| `npm run typecheck` | `nuxt typecheck` (vue-tsc); também garante a paridade de chaves pt-BR/inglês |

Mudou uma tela ou um fluxo de formulário? `npm test` sozinho não basta: rode também `npm run test:e2e`.

## Estrutura

```
app/
  application/
    locales/{pt-br,en}/index.ts   # agregam os textos de cada módulo, uma chave por módulo
    shared/
      components/                 # SiteHome, LanguageToggle, ThemeToggle, CultureHint, TileDivider, SvgSprites
      composables/                # useLocale/useLang, useTheme, useSiteSeo, ...
      seo/siteSeo.ts              # dados do evento, slogan, SEO por idioma, JSON-LD
  modules/                        # uma pasta por seção da página (types, composables, components, views, locales)
    hero  about  serTaoMar  schedule  speakers  sponsors
    communities  venue  faq  notify  footer  culture
    login                         # módulo de referência herdado do template, fora do site público
  pages/
    index.vue                     # "/"   (pt-BR)
    en/index.vue                  # "/en" (inglês), mesmo componente SiteHome
    login.vue
e2e/                              # specs Playwright, uma por seção mais tema e idioma
public/                           # imagens, imagens OG, robots.txt, sitemap.xml, llms.txt
docs/ARCHITECTURE.md              # regras de camada da convenção de módulos
```

## Como algumas coisas funcionam

- **Idiomas:** cada idioma é uma página estática própria (`/` e `/en`). O idioma vem da rota, sem biblioteca de i18n: `useLocale('<módulo>')` devolve os textos do módulo para a página atual. Todo módulo tem `locales/pt-br` e `locales/en`; o inglês é tipado como `typeof ptBr`, então chave faltando ou sobrando quebra o `npm run typecheck`. Texto novo vai nos **dois** idiomas.
- **Temas:** `:root` é o Litoral (padrão) e `[data-theme='sertao']` redefine cores, fontes e tokens de forma (borda, sombra, raios). Os componentes só usam tokens `var(--c-…)`, nunca hex direto. A escolha fica no `localStorage` e é aplicada antes da primeira pintura por um script inline, sem piscar. A arte específica de cada tema usa as classes `.only-litoral` / `.only-sertao` (as duas estão no HTML; o CSS esconde uma).
- **Dicas culturais:** passar o mouse, focar com o teclado ou tocar em elementos da arte (farol, sol, azulejo, centro histórico…) abre um balão curto sobre a cultura local. Os textos ficam em `modules/culture/locales`.
- **SEO / GEO:** título, descrição, canonical, `hreflang`, Open Graph e JSON-LD por idioma (`useSiteSeo`), `sitemap.xml` com alternates, `robots.txt` e `llms.txt`. Os dados do evento (datas, local, slogan) têm uma fonte única: `app/application/shared/seo/siteSeo.ts`.
- **Nova rota prerenderizada:** adicione em `nitro.prerender.routes` no `nuxt.config.ts` e no sitemap. Uma página traduzida precisa de rota `/en/...`.

## Deploy

O site é estático e fica na Hostinger, em `phpeste.php-pb.net`. O site da Hostinger puxa a branch **`deploy`** deste repositório, e cada push nela republica o site. Essa branch guarda **só o resultado do build** (sem código-fonte), então não edite à mão.

```bash
git checkout main && git pull
npm run generate

# publica o build como único commit da branch `deploy`
cd .output/public
git init -q -b deploy
git add -A
git commit -q -m "deploy: build $(git -C ../.. rev-parse --short HEAD)"
git remote add origin git@github.com:tecrodrigocastro/site-phpeste2027.git
git push -f origin deploy
```

Variáveis de ambiente opcionais (`.env`): `NUXT_PUBLIC_SITE_URL` (padrão `https://phpeste.php-pb.net`) e `NUXT_PUBLIC_API_BASE` (só usada pelo módulo `login` do template).

## Arquitetura e convenções

O projeto nasceu do [`base_nuxt_modular`](https://github.com/tecrodrigocastro/base_nuxt_modular), um template Nuxt com convenção de módulo por feature (`app/modules/{nome}/`: types → services → composables → components → views). As regras estão em [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), [`.claude/rules/architecture.md`](.claude/rules/architecture.md) e [`.claude/rules/naming-conventions.md`](.claude/rules/naming-conventions.md); o `CLAUDE.md` passa o mesmo contexto para assistentes de IA. Em resumo:

- o `services/` de um módulo nunca traduz a resposta da API (só os composables), e `views/` nunca chama service direto;
- nada de store Pinia por módulo; estado global fica em `app/stores/`;
- todo módulo com view é registrado em `app/pages/` e nos dois agregadores de locale;
- testes unitários ficam colados no código (`*.test.ts`); os specs do Playwright ficam em `e2e/`.

## Contato

Patrocínio e parcerias: use o botão "Quero patrocinar" no site (WhatsApp). Comunidade: [php-pb.net](https://php-pb.net).
