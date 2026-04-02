import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import '@abadikan/ds/styles'
import './style.css'
import App from './App.vue'

const i18n = createI18n({
  legacy: false,
  locale: 'id',
  messages: {},
})

createApp(App).use(i18n).mount('#app')
