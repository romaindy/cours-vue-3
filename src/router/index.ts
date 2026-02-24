import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/pages/index.vue'
import Cart from '@/pages/cart.vue'
import Checkout from '@/pages/checkout.vue'
import Dashboard from '@/pages/dashboard.vue'
import DashboardIndex from '@/pages/dashboard/index.vue'
import Account from '@/pages/dashboard/account.vue'
import Orders from '@/pages/dashboard/orders.vue'

const routes = [
  {
    path: '/',
    component: Home,
  },
  {
    path: '/cart',
    component: Cart,
  },
  {
    path: '/checkout',
    component: Checkout,
  },
  {
    path: '/dashboard',
    component: Dashboard,
    children: [
      {
        path: '',
        component: DashboardIndex,
      },
      {
        path: 'account',
        component: Account,
      },
      {
        path: 'orders',
        component: Orders,
      },
    ],
  },
]
const index = createRouter({
  history: createWebHistory(),
  routes,
})

export default index
