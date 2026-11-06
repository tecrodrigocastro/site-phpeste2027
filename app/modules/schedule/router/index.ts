import type { RouteRecordRaw } from 'vue-router'

const ScheduleView = () => import('../views/ScheduleView.vue')

// Registro documental. "Programação" é uma seção da home (âncora #programacao),
// renderizada em app/pages/index.vue depois de "Palestrantes".
export const scheduleRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home-schedule',
    component: ScheduleView,
    meta: { anchor: '#programacao' },
  },
]

export default scheduleRoutes
