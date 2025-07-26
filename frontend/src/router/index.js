// src/router/index.js

import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CallbackView from '../views/CallbackView.vue'
import DashboardView from '../views/DashboardView.vue'
import { useUserStore } from '../store/user'

// Define your app routes
const routes = [
  { path: '/', redirect: '/login' }, // Redirect root to login
  { path: '/login', component: LoginView }, // Public login page
  { path: '/auth/google/callback', component: CallbackView }, // OAuth callback
  { path: '/dashboard', component: DashboardView }, // Protected dashboard
]

// Create router instance
const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation guard to protect routes
router.beforeEach((to, from, next) => {
  const publicPages = ['/login', '/auth/google/callback']
  const authRequired = !publicPages.includes(to.path)

  const userStore = useUserStore()
  userStore.loadUser()

  if (authRequired && !userStore.user) {
    // Not logged in and trying to access protected page
    return next('/login')
  }

  next()
})

export { router }
