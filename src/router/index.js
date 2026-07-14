import { createRouter, createWebHistory } from 'vue-router'

import Dashboard from '@/views/Dashboard.vue'
import Favourites from '@/views/Favourites.vue'
import Settings from '@/views/Settings.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: Dashboard,
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: Favourites,
    },
    {
      path: '/settings',
      name: 'settings',
      component: Settings,
    }
  ],
})

export default router