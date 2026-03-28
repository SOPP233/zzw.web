import { createRouter, createWebHistory } from 'vue-router'
import { h } from 'vue'
import Layout from '../layout/index.vue'

const OrdersPage = {
  name: 'OrdersPage',
  render() {
    return h('div', { class: 'page-placeholder' }, '订单列表页面')
  },
}

const SchedulePage = {
  name: 'SchedulePage',
  render() {
    return h('div', { class: 'page-placeholder' }, '排产工作台页面')
  },
}

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/orders',
    children: [
      {
        path: 'orders',
        name: 'Orders',
        component: OrdersPage,
      },
      {
        path: 'schedule',
        name: 'Schedule',
        component: SchedulePage,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
