import { createRouter, createWebHistory } from 'vue-router'
import ArticleList from '../features/article/views/ArticleList.vue'
import HomePage from '../features/home/views/HomePage.vue'

const routes = [
    {
        path: '/',
        redirect: '/home'
    },
    {
        path: '/home',
        component: HomePage
    },
    {
        path: '/article',
        component: ArticleList
    },
]

export default createRouter({
    history: createWebHistory(),
    routes
})