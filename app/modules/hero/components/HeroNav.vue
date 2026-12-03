<script setup lang="ts">
import { Menu, X } from '@lucide/vue'
import ThemeToggle from '@/application/shared/components/ThemeToggle.vue'
import LanguageToggle from '@/application/shared/components/LanguageToggle.vue'
import { useHeroNav } from '../composables/useHeroNav'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('hero')

const { menuOpen, links, toggleMenu, closeMenu } = useHeroNav()
</script>

<template>
  <header class="hero-header">
    <div class="wrap hero-header__bar">
      <a href="#topo" :aria-label="locale.homeLabel" class="hero-header__logo">
        <img src="/images/logo-phpeste-2027.png" :alt="locale.logoAlt" width="122" />
      </a>

      <nav class="hero-nav" :aria-label="locale.mainNavLabel">
        <a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a>
      </nav>

      <div class="hero-header__actions">
        <div class="hero-lang hero-lang--bar"><LanguageToggle :label="locale.languageLabel" /></div>
        <ThemeToggle :label="locale.themeLabel" :litoral="locale.themeLitoral" :sertao="locale.themeSertao" />
        <a class="hero-btn hero-nav-cta" href="#avise">{{ locale.notifyMe }}</a>
        <button
          type="button"
          class="hero-burger"
          :aria-label="menuOpen ? locale.closeMenu : locale.openMenu"
          :aria-expanded="menuOpen"
          aria-controls="hero-mobile-nav"
          @click="toggleMenu"
        >
          <X v-if="menuOpen" :size="24" :stroke-width="2.4" aria-hidden="true" />
          <Menu v-else :size="24" :stroke-width="2.4" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div v-if="menuOpen" id="hero-mobile-nav" class="wrap hero-mobile">
      <nav :aria-label="locale.mobileNavLabel">
        <a v-for="link in links" :key="link.href" :href="link.href" @click="closeMenu">{{ link.label }}</a>
        <a href="#avise" class="hero-mobile__cta" @click="closeMenu">{{ locale.notifyMe }}</a>
      </nav>
      <!-- Em telas estreitas o seletor de idioma sai da barra (não cabe) e vem para o menu. -->
      <div class="hero-lang hero-lang--menu"><LanguageToggle :label="locale.languageLabel" /></div>
    </div>
  </header>
</template>

<style scoped>
.hero-header { position: relative; z-index: 6; }
.hero-header__bar {
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  padding-top: 20px; padding-bottom: 12px;
}
.hero-header__logo { display: flex; }
.hero-header__logo { flex-shrink: 0; }
.hero-header__logo img { width: 122px; height: auto; display: block; }

.hero-nav {
  display: flex; align-items: center; gap: clamp(14px, 2.2vw, 30px);
  font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
}
.hero-nav a { color: var(--c-ink); text-decoration: none; }
.hero-nav a:hover { color: var(--c-primary); }

.hero-header__actions { display: flex; align-items: center; gap: 8px; }
.hero-nav-cta {
  display: inline-flex; align-items: center; min-height: 46px; padding: 0 22px;
  background: var(--c-accent); color: var(--c-ink); border: var(--bw) solid var(--c-ink); box-shadow: calc(4px * var(--sh)) calc(4px * var(--sh)) 0 var(--c-ink); border-radius: var(--r-btn);
  font-weight: 700; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none; white-space: nowrap;
}

.hero-burger {
  display: none; width: 48px; height: 48px; align-items: center; justify-content: center;
  border: var(--bw) solid var(--c-ink); background: var(--c-white); color: var(--c-ink); cursor: pointer; border-radius: var(--r-btn);
}

.hero-mobile { padding-bottom: 12px; }
.hero-mobile nav {
  display: flex; flex-direction: column; gap: 2px; padding: 10px;
  background: var(--c-white); border: var(--bw) solid var(--c-ink); box-shadow: calc(6px * var(--sh)) calc(6px * var(--sh)) 0 var(--c-ink); border-radius: var(--r-card);
}
.hero-mobile a {
  display: flex; align-items: center; min-height: 46px; padding: 0 12px;
  color: var(--c-ink); text-decoration: none; font-weight: 700; text-transform: uppercase;
  letter-spacing: 0.1em; font-size: 14px;
}
.hero-mobile .hero-mobile__cta {
  justify-content: center; min-height: 50px; margin-top: 6px; background: var(--c-accent); border: var(--bw) solid var(--c-ink);
}

.hero-lang--menu { display: none; margin-top: 10px; }

/* Com o seletor de idioma a barra enche antes: o CTA some primeiro, depois o menu vira burger. */
@media (max-width: 1200px) {
  .hero-nav-cta { display: none; }
}
@media (max-width: 980px) {
  .hero-nav { display: none; }
  .hero-burger { display: inline-flex; }
}
@media (max-width: 560px) {
  .hero-lang--bar { display: none; }
  .hero-lang--menu { display: block; }
}
</style>
