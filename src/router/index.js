import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CourseListView from '../views/CourseListView.vue'
import CourseDetailView from '../views/CourseDetailView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/courses', name: 'courses', component: CourseListView },
    { path: '/courses/:id', name: 'course-detail', component: CourseDetailView },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
