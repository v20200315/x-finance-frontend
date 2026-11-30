/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent
  export default component
}

declare global {
  interface ImportMetaEnv {
    readonly VITE_API_BASE_URL: string
  }
}

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    titleKey?: string
  }
}

export {}
