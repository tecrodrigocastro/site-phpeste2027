<script setup lang="ts">
import CommunityCard from '../components/CommunityCard.vue'
import { useCommunities } from '../composables/useCommunities'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('communities')

const { communities } = useCommunities()
// Inclinação alternada dos cartões, como no design.
const rotations = [-1.5, 1, -1, 1.5, -1, 1.5, -1.5, 1, -1, 1.5, -1.5, 1, -1, 1.5, -1, 1]
</script>

<template>
  <section id="comunidades" class="communities" :aria-label="locale.ariaLabel">
    <div class="wrap communities__content">
      <h2 class="disp communities__title">
        {{ locale.titleBefore }} <span class="acc communities__accent">{{ locale.titleAccent }}</span>
      </h2>
      <p class="communities__text">{{ locale.description }}</p>
      <div class="communities__board">
        <svg class="communities__rope" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 8 C250 52 750 52 1000 8" fill="none" stroke="var(--c-ink)" stroke-width="3" vector-effect="non-scaling-stroke" />
        </svg>
        <ul class="communities__grid">
          <CommunityCard
            v-for="(community, index) in communities"
            :key="community.id"
            :community="community"
            :rotation="rotations[index % rotations.length]!"
          />
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.communities { position: relative; padding: 0 0 clamp(64px, 8vw, 112px); }
.communities__content { display: flex; flex-direction: column; align-items: center; gap: 28px; text-align: center; }
.communities__title { margin: 0; font-size: clamp(32px, 4vw, 54px); line-height: 1.05; }
.communities__accent { color: var(--c-primary); }
.communities__text { margin: 0; max-width: 34em; color: var(--c-muted); }
.communities__board { position: relative; width: 100%; padding-top: 34px; }
.communities__rope { position: absolute; left: 0; top: 0; width: 100%; height: 60px; }
.communities__grid {
  position: relative; list-style: none; margin: 0; padding: 0; width: 100%;
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 30px 22px;
}
/* A última linha incompleta fica centralizada em vez de colada à esquerda. */
@media (min-width: 1101px) {
  .communities__grid > :last-child:nth-child(5n + 1) { grid-column: 3; }
}
@media (max-width: 1100px) {
  .communities__grid { grid-template-columns: repeat(3, 1fr); }
  .communities__grid > :last-child:nth-child(3n + 1) { grid-column: 2; }
}
@media (max-width: 860px) {
  .communities__grid { grid-template-columns: repeat(2, 1fr); gap: 26px 16px; }
  .communities__grid > :last-child:nth-child(3n + 1) { grid-column: auto; }
  .communities__grid > :last-child:nth-child(odd) {
    grid-column: 1 / -1; justify-self: center; width: calc(50% - 8px);
  }
}
</style>
