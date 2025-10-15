import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import CourseDetail from '../views/CourseDetail.vue'
import Favorites from '../views/Favorites.vue'
import Login from '../views/Login.vue'


const routes = [
    { path: '/', component: Home },
    { path: '/detail/:id', component: CourseDetail },
    { path: '/favorites', component: Favorites },
    { path: '/login', component: Login }
]


const router = createRouter({
    history: createWebHistory(),
    routes
})


export default router