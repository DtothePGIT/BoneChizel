import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/shows',
      name: 'shows',
      component: () => import('../views/ShowsView.vue'),
    },
    {
      path: '/merch',
      name: 'merch',
      component: () => import('../views/MerchView.vue'),
    }
  ],
})

export default router
