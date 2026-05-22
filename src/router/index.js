import { createRouter, createWebHistory } from 'vue-router'
import Workspace from '../views/Workspace.vue'

const routes = [
  {
    path: '/workspace',
    name: 'Workspace',
    component: Workspace
  },
  {
    path: '/',
    redirect: '/workspace'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
