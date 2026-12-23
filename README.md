# PHPeste 2027: event website

[Versão em português](README.pt-BR.md)

Website of **PHPeste 2027**, the biggest developer conference in Northeast Brazil: **October 8–9, 2027**, at UNIESP - Centro Universitário, in **João Pessoa (PB)**. Organized by the [PHP-PB](https://php-pb.net) community.

**Live:** <https://phpeste.php-pb.net> (Portuguese) · <https://phpeste.php-pb.net/en> (English)

It is a static, fully prerendered Nuxt site: landing page with the event pitch, schedule, speakers, sponsorship call, partner communities, FAQ, venue and a sign-up list for ticket news. Two visual themes (**Litoral** and **Sertão**) and two languages (**pt-BR** and **English**).

## Stack

- [Nuxt 4](https://nuxt.com) + Vue 3 (`<script setup lang="ts">`), static generation (`nuxt generate`)
- Tailwind CSS v4 + [DaisyUI](https://daisyui.com), design tokens as CSS variables
- Pinia (session store inherited from the template), `@lucide/vue` icons
- Vitest (unit/component) + Playwright (end to end)

## Running locally

```bash
npm install
npx playwright install chromium   # once, only needed for the e2e tests
cp .env.example .env
npm run dev                       # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | dev server |
| `npm run generate` | static build into `.output/public` (what gets deployed) |
| `npm run preview` | serves the production build |
| `npm test` | Vitest, fast, one test per layer of each module |
| `npm run test:e2e` | Playwright against a real browser (boots its own Nuxt server) |
| `npm run typecheck` | `nuxt typecheck` (vue-tsc); also enforces pt-BR/English key parity |

A change to a screen or form flow is not verified by `npm test` alone: run `npm run test:e2e` too.

## Structure

```
app/
  application/
    locales/{pt-br,en}/index.ts   # aggregate every module's texts, one key per module
    shared/
      components/                 # SiteHome, LanguageToggle, ThemeToggle, CultureHint, TileDivider, SvgSprites
      composables/                # useLocale/useLang, useTheme, useSiteSeo, ...
      seo/siteSeo.ts              # event data, slogan, per-language SEO copy, JSON-LD
  modules/                        # one folder per page section (types, composables, components, views, locales)
    hero  about  serTaoMar  schedule  speakers  sponsors
    communities  venue  faq  notify  footer  culture
    login                         # reference module inherited from the template, not part of the public site
  pages/
    index.vue                     # "/"   (pt-BR)
    en/index.vue                  # "/en" (English), same SiteHome component
    login.vue
e2e/                              # Playwright specs, one per section plus theme and language
public/                           # images, OG images, robots.txt, sitemap.xml, llms.txt
docs/ARCHITECTURE.md              # layer rules of the module convention
```

## How some things work

- **Languages:** each language is its own static page (`/` and `/en`). The language comes from the route, with no i18n library: `useLocale('<module>')` returns that module's texts for the current page. Every module has `locales/pt-br` and `locales/en`; the English one is typed as `typeof ptBr`, so a missing or extra key breaks `npm run typecheck`. New text goes in **both** languages.
- **Themes:** `:root` is Litoral (default) and `[data-theme='sertao']` redefines colors, fonts and shape tokens (border, shadow, radii). Components only use `var(--c-…)` tokens, never raw hex. The choice persists in `localStorage` and is applied before first paint by an inline script, so there is no flash. Theme-specific art uses the `.only-litoral` / `.only-sertao` classes (both are in the HTML; CSS hides one).
- **Culture hints:** hovering, focusing or tapping elements of the artwork (lighthouse, sun, tiles, historic center…) opens a short balloon about local culture. Texts live in `modules/culture/locales`.
- **SEO / GEO:** per-language title, description, canonical, `hreflang`, Open Graph and JSON-LD (`useSiteSeo`), `sitemap.xml` with alternates, `robots.txt` and `llms.txt`. Event data (dates, venue, slogan) has a single source: `app/application/shared/seo/siteSeo.ts`.
- **New prerendered route:** add it to `nitro.prerender.routes` in `nuxt.config.ts` and to the sitemap. A translated page needs a `/en/...` route.

## Deploy

The site is static and hosted on Hostinger at `phpeste.php-pb.net`. The Hostinger site pulls the **`deploy`** branch of this repository, and every push to it republishes the site. That branch holds **only the build output** (no source), so don't edit it by hand.

```bash
git checkout main && git pull
npm run generate

# publish the build as the only commit of the `deploy` branch
cd .output/public
git init -q -b deploy
git add -A
git commit -q -m "deploy: build $(git -C ../.. rev-parse --short HEAD)"
git remote add origin git@github.com:tecrodrigocastro/site-phpeste2027.git
git push -f origin deploy
```

Optional environment variables (`.env`): `NUXT_PUBLIC_SITE_URL` (defaults to `https://phpeste.php-pb.net`) and `NUXT_PUBLIC_API_BASE` (only used by the template's `login` module).

## Architecture and conventions

The project started from [`base_nuxt_modular`](https://github.com/tecrodrigocastro/base_nuxt_modular), a Nuxt template with a module-per-feature convention (`app/modules/{name}/`: types → services → composables → components → views). The rules are in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), [`.claude/rules/architecture.md`](.claude/rules/architecture.md) and [`.claude/rules/naming-conventions.md`](.claude/rules/naming-conventions.md); `CLAUDE.md` gives AI assistants the same context. In short:

- a module's `services/` never translate the API response (only composables do), and `views/` never call services directly;
- no per-module Pinia store; global state lives in `app/stores/`;
- every module with a view is registered in `app/pages/` and in both locale aggregators;
- unit tests are colocated (`*.test.ts`); Playwright specs live in `e2e/`.

## Contact

Sponsorship and partnerships: use the "I want to sponsor" button on the site (WhatsApp). Community: [php-pb.net](https://php-pb.net).
