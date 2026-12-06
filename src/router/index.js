import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'

const routes = [
  {
    path: '/:lang',    
    children: [
      {
        path: 'index',
        name: 'Index',
        component: HomePage
      },
      {
        path: 'anonymous',
        name: 'Anonymous',
        component: HomePage
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    const section = to.hash && document.getElementById(to.hash.slice(1))
    if (section) return { el: section, top: 18 }
  }
})

export default router
