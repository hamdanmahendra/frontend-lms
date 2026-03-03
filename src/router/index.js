import { createRouter, createWebHistory } from "vue-router"
import AuthPage from "@/components/Auth/AuthPage.vue"
import Dashboard from "@/views/Dashboard.vue"

const routes = [
  {
    path: "/",
    redirect: "/auth"
  },
  {
    path: "/auth",
    component: AuthPage
  },
  {
    path: "/dashboard",
    component: Dashboard
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token")

  if (to.path === "/dashboard" && !token) {
    next("/auth")
  } else {
    next()
  }
})

export default router