import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CardView from '../views/CardView.vue' 

import tabView from '../views/tabView.vue' 
import introView from '../views/introView.vue'
import QuizView from '../views/QuizView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/card',
      name: 'card',
      component: CardView,
    },

    {
      path: '/tab',
      name: 'tab',
      component: tabView,
    },

    {
      path: '/intro',
      name: 'intro',
      component: introView,
    },

    {
      path: '/quiz',
      name: 'quiz',
      component:QuizView,
    },
  ],
})

export default router