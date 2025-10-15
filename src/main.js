import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

// 1. 导入 pinia
import { createPinia } from 'pinia'


// 2. 创建 pinia 实例
const pinia = createPinia()


// 3. 挂载 pinia
createApp(App)
.use(pinia)
.mount('#app')
