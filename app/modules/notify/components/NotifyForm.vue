<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { useNotify } from '../composables/useNotify'
import { useLocale } from '@/application/shared/composables/useLocale'

const locale = useLocale('notify')

const { email, errorMessage, isSubmitting, isSuccess, submit } = useNotify()
</script>

<template>
  <form class="notify-form" novalidate @submit.prevent="submit">
    <label for="notify-email" class="notify-form__label">{{ locale.emailLabel }}</label>
    <div class="notify-form__row">
      <input
        id="notify-email"
        v-model="email"
        type="email"
        name="email"
        class="notify-form__input"
        :placeholder="locale.emailPlaceholder"
        autocomplete="email"
        :aria-invalid="errorMessage ? 'true' : 'false'"
        :aria-describedby="errorMessage ? 'notify-feedback' : undefined"
        :disabled="isSubmitting"
      />
      <button type="submit" class="hero-btn notify-form__submit" :disabled="isSubmitting">
        {{ isSubmitting ? locale.submitting : locale.submit }}
        <ArrowRight :size="18" :stroke-width="2.6" aria-hidden="true" />
      </button>
    </div>
    <p v-if="errorMessage" id="notify-feedback" class="notify-form__feedback notify-form__feedback--error" role="alert">
      {{ errorMessage }}
    </p>
    <p v-else-if="isSuccess" class="notify-form__feedback" role="status">{{ locale.success }}</p>
  </form>
</template>

<style scoped>
.notify-form { flex: 1 1 min(340px, 100%); display: flex; flex-direction: column; gap: 12px; }
.notify-form__label { font-weight: 700; font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; }
.notify-form__row { display: flex; flex-wrap: wrap; gap: 14px; }
.notify-form__input {
  flex: 1 1 220px; min-height: 58px; padding: 0 20px; border-radius: var(--r-btn); border: var(--bw) solid var(--c-ink); background: var(--c-white);
  color: var(--c-ink); font-family: var(--font-body); font-size: 16px; box-sizing: border-box;
}
.notify-form__input[aria-invalid='true'] { border-color: var(--c-accent); }
.notify-form__submit {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 58px; padding: 0 28px;
  border: var(--bw) solid var(--c-ink); background: var(--c-accent); color: var(--c-ink); box-shadow: calc(5px * var(--sh)) calc(5px * var(--sh)) 0 var(--c-ink); border-radius: var(--r-btn);
  font-family: var(--font-body); font-weight: 700; font-size: 14px; letter-spacing: 0.1em;
  text-transform: uppercase; cursor: pointer;
}
.notify-form__submit:disabled { opacity: 0.7; cursor: progress; }
.notify-form__feedback {
  margin: 0; padding: 10px 14px; background: var(--c-white); color: var(--c-ink); border: var(--bw) solid var(--c-ink); font-weight: 600;
}
.notify-form__feedback--error { background: var(--c-accent); }
</style>
