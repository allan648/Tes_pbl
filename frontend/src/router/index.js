import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Catalog from '../views/Catalog.vue'
import Login from '../views/Login.vue'
import Admin from '../views/Admin.vue'
import About from '../views/About.vue'
import Profile from '../views/Profile.vue'
import Categories from '../views/Categories.vue'
import MyOrders from '../views/MyOrders.vue'
import { supabase } from '../supabase'
import { useAppStore } from '../store'

const routes = [
  { path: '/', component: Home },
  { path: '/katalog', component: Catalog },
  { path: '/categories', component: Categories },
  { path: '/about', component: About },
  { path: '/login', component: Login },
  { path: '/register', component: () => import('../views/Register.vue') },
  { 
    path: '/profile', 
    component: Profile,
    meta: { requiresAuth: true }
  },
  { 
    path: '/my-orders', 
    component: MyOrders,
    meta: { requiresAuth: true }
  },
  { 
    path: '/admin', 
    component: Admin,
    meta: { requiresAuth: true, requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, from, next) => {
  const store = useAppStore()
  if (to.meta.requiresAuth) {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return next('/login')
    
    if (to.meta.requiresAdmin) {
      if (!store.profile) await store.fetchUser()
      if (store.profile?.role !== 'admin') return next('/')
    }
  }
  next()
})

export default router
