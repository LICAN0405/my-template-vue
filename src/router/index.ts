import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/template/patient-key-points',
    },
    {
      path: '/template/patient-key-points',
      name: 'PatientKeyPoints',
      component: () => import('../views/patient-key-points/index.vue'),
      meta: {
        title: '患者关键节点',
      },
    },
  ],
})

export default router
