<script setup lang="ts">
import { useSiteSeo } from '@/application/shared/composables/useSiteSeo'
import HeroView from '@/modules/hero/views/HeroView.vue'
import AboutView from '@/modules/about/views/AboutView.vue'
import SerTaoMarView from '@/modules/serTaoMar/views/SerTaoMarView.vue'
import SpeakersView from '@/modules/speakers/views/SpeakersView.vue'
import ScheduleView from '@/modules/schedule/views/ScheduleView.vue'
import VenueView from '@/modules/venue/views/VenueView.vue'
import CommunitiesView from '@/modules/communities/views/CommunitiesView.vue'
import SponsorsView from '@/modules/sponsors/views/SponsorsView.vue'
import FaqView from '@/modules/faq/views/FaqView.vue'
import NotifyView from '@/modules/notify/views/NotifyView.vue'
import FooterView from '@/modules/footer/views/FooterView.vue'

useSiteSeo()
</script>

<template>
  <HeroView />
  <AboutView />
  <SerTaoMarView />
  <SpeakersView />
  <ScheduleView />
  <VenueView />
  <CommunitiesView />
  <SponsorsView />
  <FaqView />
  <NotifyView />
  <FooterView />
</template>
