<script setup lang="ts">
import TileDivider from '@/application/shared/components/TileDivider.vue'
import NotifyForm from '../components/NotifyForm.vue'
import locale from '../locales/pt-br'
</script>

<template>
  <TileDivider />
  <section id="avise" class="notify">
    <div
      class="burst notify__burst"
      style="background: repeating-conic-gradient(var(--c-primary) 0 6deg, var(--c-primary-2) 6deg 12deg)"
    />
    <svg class="notify__sun" viewBox="0 0 160 160" aria-hidden="true"><use href="#sun" width="160" height="160" /></svg>
    <svg class="sway1 notify__wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 24 C120 4 240 4 360 24 S600 44 720 24 S960 4 1080 24 S1320 44 1440 24 V80 H0Z" fill="var(--c-ink)" />
    </svg>
    <svg class="bob notify__boat" viewBox="0 0 120 100" aria-hidden="true"><use href="#boat" width="120" height="100" /></svg>

    <div class="wrap notify__content">
      <div class="notify__text">
        <h2 class="disp notify__title">
          {{ locale.titleBefore }} <span class="notify__accent">{{ locale.titleAccent }}</span> {{ locale.titleAfter }}
        </h2>
        <p>{{ locale.description }}</p>
      </div>
      <NotifyForm />
    </div>
  </section>
</template>

<style scoped>
.notify { position: relative; overflow: hidden; background: var(--c-primary); color: var(--c-white); }
.notify__burst {
  position: absolute; top: 20%; left: 84%; width: 2600px; height: 2600px; border-radius: 50%; pointer-events: none;
}
.notify__sun { position: absolute; right: 6%; top: 40px; width: clamp(110px, 14vw, 190px); }
.notify__wave { position: absolute; left: -5%; width: 110%; bottom: 0; height: 70px; }
.notify__boat { position: absolute; left: 46%; bottom: 48px; width: 84px; }
.notify__content {
  position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 36px 64px;
  padding-top: clamp(56px, 7vw, 100px); padding-bottom: clamp(110px, 12vw, 160px);
}
.notify__text { flex: 1 1 min(340px, 100%); display: flex; flex-direction: column; gap: 16px; }
.notify__text p { margin: 0; color: var(--c-white); font-weight: 500; }
.notify__title { margin: 0; font-size: clamp(36px, 4.8vw, 66px); line-height: 1; text-shadow: 3px 3px 0 var(--c-ink); }
.notify__accent { color: var(--c-accent); }
@media (max-width: 860px) {
  .notify__boat { display: none; }
}
</style>
