<script setup lang="ts">
import { Menu, X } from '@lucide/vue'
import { useHeroNav } from '../composables/useHeroNav'
import locale from '../locales/pt-br'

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
.hero-header__logo img { width: 122px; height: auto; display: block; }

.hero-nav {
  display: flex; align-items: center; gap: clamp(14px, 2.2vw, 30px);
  font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
}
.hero-nav a { color: #0b2d52; text-decoration: none; }
.hero-nav a:hover { color: #0e78c4; }

.hero-header__actions { display: flex; align-items: center; gap: 8px; }
.hero-nav-cta {
  display: inline-flex; align-items: center; min-height: 46px; padding: 0 22px;
  background: #f5b826; color: #0b2d52; border: 3px solid #0b2d52; box-shadow: 4px 4px 0 #0b2d52;
  font-weight: 700; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none;
}

.hero-burger {
  display: none; width: 48px; height: 48px; align-items: center; justify-content: center;
  border: 3px solid #0b2d52; background: #fff; color: #0b2d52; cursor: pointer;
}

.hero-mobile { padding-bottom: 12px; }
.hero-mobile nav {
  display: flex; flex-direction: column; gap: 2px; padding: 10px;
  background: #fff; border: 3px solid #0b2d52; box-shadow: 6px 6px 0 #0b2d52;
}
.hero-mobile a {
  display: flex; align-items: center; min-height: 46px; padding: 0 12px;
  color: #0b2d52; text-decoration: none; font-weight: 700; text-transform: uppercase;
  letter-spacing: 0.1em; font-size: 14px;
}
.hero-mobile .hero-mobile__cta {
  justify-content: center; min-height: 50px; margin-top: 6px; background: #f5b826; border: 3px solid #0b2d52;
}

@media (max-width: 860px) {
  .hero-nav, .hero-nav-cta { display: none; }
  .hero-burger { display: inline-flex; }
}
</style>
