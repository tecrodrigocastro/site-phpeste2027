import type { RouteRecordRaw } from 'vue-router'

const FaqView = () => import('../views/FaqView.vue')

// Registro documental. "FAQ" é uma seção da home (âncora #faq), renderizada em
// app/pages/index.vue depois de "Patrocínio".
export const faqRoutes: RouteRecordRaw[] = [
  { path: '/', name: 'home-faq', component: FaqView, meta: { anchor: '#faq' } },
]

export default faqRoutes
