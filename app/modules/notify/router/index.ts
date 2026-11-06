import type { RouteRecordRaw } from 'vue-router'

const NotifyView = () => import('../views/NotifyView.vue')

// Registro documental. "Quero ser avisado" é uma seção da home (âncora #avise),
// renderizada em app/pages/index.vue depois do FAQ.
export const notifyRoutes: RouteRecordRaw[] = [
  { path: '/', name: 'home-notify', component: NotifyView, meta: { anchor: '#avise' } },
]

export default notifyRoutes
