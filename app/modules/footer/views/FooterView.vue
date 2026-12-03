<script setup lang="ts">
import { MessageCircle } from '@lucide/vue'
import { useFooter } from '../composables/useFooter'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('footer')

const { navLinks, socials, communityUrl } = useFooter()
</script>

<template>
  <footer id="contato" class="site-footer">
    <svg class="footer__waves only-litoral" viewBox="0 0 100 40" fill="none" stroke="var(--c-water)" stroke-width="3" aria-hidden="true">
      <path d="M0 8 Q12 0 25 8 T50 8 T75 8 T100 8" />
      <path d="M0 20 Q12 12 25 20 T50 20 T75 20 T100 20" />
      <path d="M0 32 Q12 24 25 32 T50 32 T75 32 T100 32" />
    </svg>
    <div class="wrap footer__grid">
      <div class="footer__brand">
        <span class="footer__badge"><img src="/images/logo-phpeste-2027.png" :alt="locale.logoAlt" width="120" /></span>
        <p>{{ locale.tagline }}</p>
        <div class="footer__socials" role="group" :aria-label="locale.socialLabel">
          <a v-for="s in socials" :key="s.id" :href="s.href" :aria-label="s.label" class="footer__social"
            :target="s.href.startsWith('http') ? '_blank' : undefined" rel="noopener">
            <svg v-if="s.id === 'github'" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
            <svg v-else-if="s.id === 'x'" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-7.2 8.2L23 22h-6.6l-5.2-6.8L5.2 22H2l7.7-8.8L1.5 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.8L7.4 3.9H5.5L17.7 20Z"/></svg>
            <MessageCircle v-else :size="20" aria-hidden="true" />
          </a>
        </div>
      </div>
      <nav class="footer__col" :aria-label="locale.navTitle">
        <h3>{{ locale.navTitle }}</h3>
        <a v-for="l in navLinks" :key="l.href" :href="l.href">{{ l.label }}</a>
      </nav>
      <div class="footer__col">
        <h3>{{ locale.venueTitle }}</h3>
        <span>{{ locale.venueCity }}</span>
        <span>{{ locale.venueCountry }}</span>
      </div>
      <div class="footer__col">
        <h3>{{ locale.contactTitle }}</h3>
        <span>{{ locale.contactEmail }}</span>
        <a :href="communityUrl" target="_blank" rel="noopener">{{ locale.communitySite }}</a>
      </div>
    </div>
    <div class="footer__bottom"><div class="wrap"><p>{{ locale.copyright }}</p></div></div>
  </footer>
</template>

<style scoped>
.site-footer { position: relative; background: var(--c-ink); color: var(--c-white); overflow: hidden; }
.footer__waves { position: absolute; right: 28px; bottom: 70px; width: 100px; }
.footer__grid { position: relative; display: flex; flex-wrap: wrap; gap: 40px 64px; padding-top: 64px; padding-bottom: 48px; }
.footer__brand { flex: 1 1 260px; max-width: 340px; display: flex; flex-direction: column; gap: 18px; }
.footer__brand p { margin: 0; color: var(--c-sky); }
.footer__badge { align-self: flex-start; padding: 10px 14px; background: var(--c-white); border: var(--bw) solid var(--c-accent); box-shadow: calc(4px * var(--sh)) calc(4px * var(--sh)) 0 var(--c-accent);  border-radius: var(--r-card); }
.footer__badge img { display: block; height: auto; }
.footer__socials { display: flex; gap: 12px; }
.footer__social {
  display: inline-flex; align-items: center; justify-content: center; width: 46px; height: 46px;
  border: var(--bw) solid var(--c-sky); color: var(--c-white); border-radius: var(--r-btn);
}
.footer__col { display: flex; flex-direction: column; gap: 10px; min-width: 140px; }
.footer__col h3 { margin: 0 0 6px; font-family: var(--font-display); font-size: 20px; color: var(--c-accent); font-weight: 400; }
.footer__col a, .footer__col span { color: var(--c-white); text-decoration: none; }
.footer__bottom { position: relative; width: 100%; border-top: 1px solid color-mix(in srgb, var(--c-sky) 30%, transparent); padding: 20px 0; }
.footer__bottom p { margin: 0; font-size: 14px; color: var(--c-sky); }
</style>
