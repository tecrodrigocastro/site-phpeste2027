<script setup lang="ts">
import locale from '../locales/pt-br'
</script>

<template>
  <div class="postcards">
    <div class="postcards__stage">
      <div class="hard postcard postcard--beach">
        <div class="postcard__photo postcard__photo--beach">
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <use href="#beach" width="400" height="360" />
          </svg>
        </div>
        <div class="disp postcard__caption">{{ locale.postcardCaption }}</div>
      </div>

      <div class="hard postcard postcard--monument">
        <div class="postcard__photo postcard__photo--monument">
          <svg viewBox="0 0 300 300" aria-hidden="true">
            <circle cx="190" cy="104" r="76" fill="var(--c-accent)" />
            <use href="#cloud" x="12" y="20" width="90" height="45" style="color: var(--c-white)" />
            <path d="M0 236 C70 220 150 240 300 212 V300 H0Z" fill="var(--c-water)" />
            <path d="M0 266 C90 250 180 268 300 248 V300 H0Z" fill="var(--c-ink)" />
          </svg>
          <img src="/images/monumento-joao-pessoa.png" alt="" />
        </div>
      </div>

      <svg viewBox="0 0 120 120" class="stamp" role="img" :aria-label="locale.stampText">
        <circle cx="60" cy="60" r="54" fill="var(--c-accent)" stroke="var(--c-ink)" stroke-width="3" />
        <circle cx="60" cy="60" r="38" fill="none" stroke="var(--c-ink)" stroke-width="2" stroke-dasharray="3 5" />
        <path id="about-stamp-arc" d="M60 60 m-31 0 a31 31 0 1 1 62 0 a31 31 0 1 1 -62 0" fill="none" />
        <text font-family="Inter,sans-serif" font-weight="700" font-size="9" letter-spacing="1.6" fill="var(--c-ink)">
          <textPath href="#about-stamp-arc">{{ locale.stampText }}</textPath>
        </text>
        <path d="M44 62q8 -8 16 0t16 0" fill="none" stroke="var(--c-ink)" stroke-width="3" stroke-linecap="round" />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.postcards { flex: 1 1 min(440px, 100%); display: flex; justify-content: center; order: 2; }
.postcards__stage { position: relative; width: min(100%, 560px); aspect-ratio: 1 / 0.95; }
.postcard { position: absolute; background: var(--c-white); }
.postcard--beach { left: 0; top: 2%; width: 80%; padding: 12px 12px 46px; transform: rotate(-4deg); }
.postcard--monument { right: 0; bottom: 0; width: 52%; padding: 10px; transform: rotate(5deg); }
.postcard__photo { overflow: hidden; border: 2px solid var(--c-ink); }
.postcard__photo--beach { aspect-ratio: 4 / 3; background: var(--c-sky-3); }
.postcard__photo--beach svg { display: block; width: 100%; height: 100%; }
.postcard__photo--monument { position: relative; aspect-ratio: 1 / 1; background: var(--c-sky); }
.postcard__photo--monument svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.postcard__photo--monument img { position: absolute; left: 8%; top: 16%; width: 84%; height: auto; }
.postcard__caption { position: absolute; left: 0; right: 0; bottom: 10px; text-align: center; font-size: 20px; }
.stamp { position: absolute; right: 2%; top: -2%; width: 26%; transform: rotate(14deg); }
</style>
