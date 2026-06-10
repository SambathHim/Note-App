// import { createApp } from 'vue'
// import App from './App.vue'
// import './assets/main.css'
// import router from '@/router/index.js'
// import { createPinia } from 'pinia'
// import i18n from './i18n/i18n';

// app.use(i18n);
// const pinia = createPinia()
// const app = createApp(App)

// app.use(router)
// app.use(pinia)
// app.mount('#app')
import { createApp } from 'vue'
import App from './App.vue'
import './assets/main.css'
import router from '@/router/index.js'
import { createPinia } from 'pinia'
import i18n from './i18n/i18n'

const pinia = createPinia()
const app = createApp(App)

app.use(router)
app.use(pinia)
app.use(i18n)
app.mount('#app')
