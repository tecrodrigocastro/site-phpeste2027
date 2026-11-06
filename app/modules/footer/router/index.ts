import type { RouteRecordRaw } from 'vue-router'

const FooterView = () => import('../views/FooterView.vue')

// Registro documental. O rodapé fecha a home (âncora #contato).
export const footerRoutes: RouteRecordRaw[] = [
  { path: '/', name: 'home-footer', component: FooterView, meta: { anchor: '#contato' } },
]

export default footerRoutes
