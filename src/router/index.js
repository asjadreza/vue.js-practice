import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Home.vue'
import AboutView from '../views/About.vue'
import CounterApp from '@/views/CounterApp.vue'
import Users from '@/views/Users.vue'
import PiniaCounter from '@/views/PiniaCounter.vue'
import TodoApp from '@/views/TodoApp.vue'
import CounterTimer from '@/views/CounterTimer.vue'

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
      component: AboutView,
    },
    {
      path: '/counter-app',
      name: 'counter',
      component: CounterApp,
    },
    {
      path: '/users',
      name: 'users',
      component: Users,
    },
    {
      path: '/pinia-counter',
      name: 'pinia-counter',
      component: PiniaCounter,
    },
    {
      path: '/todo-app',
      name: 'todo-app',
      component: TodoApp,
    },
    {
      path: '/counter-timer',
      name: 'counter-timer',
      component: CounterTimer,
    },
  ],
})

export default router
