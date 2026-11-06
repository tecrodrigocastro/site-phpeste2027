<script setup lang="ts">
import LoginView from '~/modules/login/views/LoginView.vue'

// Tela do template, não deve aparecer em buscas nem em respostas de IA.
useSeoMeta({ title: 'Entrar', robots: 'noindex, nofollow' })
</script>

<template>
  <LoginView />
</template>
