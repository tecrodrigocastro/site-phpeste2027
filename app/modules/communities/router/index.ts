import type { RouteRecordRaw } from 'vue-router'

const CommunitiesView = () => import('../views/CommunitiesView.vue')

// Registro documental. "Comunidades parceiras" é uma seção da home (âncora
// #comunidades), renderizada em app/pages/index.vue depois de "Local".
export const communitiesRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home-communities',
    component: CommunitiesView,
    meta: { anchor: '#comunidades' },
  },
]

export default communitiesRoutes
