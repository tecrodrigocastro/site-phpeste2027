import type { RouteRecordRaw } from 'vue-router'

const SponsorsView = () => import('../views/SponsorsView.vue')

// Registro documental. "Patrocínio" é uma seção da home (âncora #patrocinio),
// renderizada em app/pages/index.vue depois de "Comunidades parceiras".
export const sponsorsRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home-sponsors',
    component: SponsorsView,
    meta: { anchor: '#patrocinio' },
  },
]

export default sponsorsRoutes
