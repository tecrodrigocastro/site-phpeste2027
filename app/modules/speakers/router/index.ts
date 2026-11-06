import type { RouteRecordRaw } from 'vue-router'

const SpeakersView = () => import('../views/SpeakersView.vue')

// Registro documental. "Palestrantes" é uma seção da home (âncora #palestrantes),
// renderizada em app/pages/index.vue depois de "Sobre" — não é uma página própria.
export const speakersRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home-speakers',
    component: SpeakersView,
    meta: { anchor: '#palestrantes' },
  },
]

export default speakersRoutes
