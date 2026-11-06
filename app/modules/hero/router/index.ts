import type { RouteRecordRaw } from 'vue-router'

const HeroView = () => import('../views/HeroView.vue')

// Registro documental da rota do módulo. A navegação real é resolvida pelo
// roteamento por arquivos do Nuxt (app/pages/index.vue).
export const heroRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HeroView,
  },
]

export default heroRoutes
