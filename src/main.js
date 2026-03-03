import './assets/main.css'
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap.js";
import App from './App.vue'

import { store } from './store/index'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'


const router = createRouter({
    history: createWebHistory (),
    routes,
    scrollBehavior (to, from, savedPosition) {
    return { top: 0 }
    }
})
// App.use(store)
createApp(App).use(router).use(store).mount('#app')