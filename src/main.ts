import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import {  createRouter, createWebHistory } from 'vue-router'
import Home from './components/Home.vue'
import ChildComponentAndContact from './components/Child-Component-and-Contact.vue'
const app = createApp(App)

const routes = [
    { path: "/", component: Home },
    { path: "/child/:id", component: ChildComponentAndContact }
]
const router = createRouter({
    history : createWebHistory(),
    routes : routes
})

app.use(router)

app.mount('#app')
//Developped by nomena walker