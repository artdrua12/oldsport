import { createRouter, createWebHistory } from 'vue-router'
import FirstComponent from '../view/FirstComponent.vue'

const routes = [
    { path: "/", component: FirstComponent },
    { path: "/second", component: () => import('../view/SecondComponent.vue')  },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router