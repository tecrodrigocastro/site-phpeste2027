import type { RouteRecordRaw } from 'vue-router'

const VenueView = () => import('../views/VenueView.vue')

// Registro documental. "Local" é uma seção da home (âncora #local), renderizada
// em app/pages/index.vue depois de "Programação".
export const venueRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home-venue',
    component: VenueView,
    meta: { anchor: '#local' },
  },
]

export default venueRoutes
