import type { RouteRecordRaw } from 'vue-router'

const AboutView = () => import('../views/AboutView.vue')

// Registro documental. "Sobre" é uma seção da home (âncora #sobre), renderizada
// em app/pages/index.vue logo abaixo da Hero — não é uma página própria.
export const aboutRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home-about',
    component: AboutView,
    meta: { anchor: '#sobre' },
  },
]

export default aboutRoutes
