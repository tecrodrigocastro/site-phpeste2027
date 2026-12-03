import type { RouteRecordRaw } from 'vue-router'

const SerTaoMarView = () => import('../views/SerTaoMarView.vue')

// Registro documental. A faixa é um bloco da home (entre "Sobre" e "Palestrantes"),
// renderizado em app/pages/index.vue — não é uma página própria.
export const serTaoMarRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home-ser-tao-mar',
    component: SerTaoMarView,
  },
]

export default serTaoMarRoutes
