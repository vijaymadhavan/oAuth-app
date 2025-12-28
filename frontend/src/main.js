// import { createApp } from 'vue'
// import './style.css'
// import App from './App.vue'

// createApp(App).mount('#app')

import { createApp } from 'vue'
import './assets/main.css'

import App from './App.vue'
import { createPinia } from 'pinia'
import { router } from './router'

createApp(App).use(createPinia()).use(router).mount('#app')
