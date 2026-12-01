import { createApp, type Component } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import App from './App.vue'
import './assets/styles/index.css'
import { i18n } from './locales'
import router from './router'
import { useAuthStore } from './stores/auth'
import { useThemeStore } from './stores/theme'

async function bootstrap() {
  const app = createApp(App)

  for (const [name, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(name, component as Component)
  }

  const pinia = createPinia()
  app.use(pinia)
  useThemeStore(pinia)
  await useAuthStore(pinia).initialize()

  app.use(router)
  app.use(i18n)
  app.use(ElementPlus)
  app.mount('#app')
}

void bootstrap()
