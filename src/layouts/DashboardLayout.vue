<script setup lang="ts">
import { computed, onMounted, onUnmounted, provide, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterView, useRoute } from 'vue-router'
import AppHeader from '../components/layout/AppHeader.vue'
import AppSidebar from '../components/layout/AppSidebar.vue'
import { DEFAULT_PERIOD } from '../locales'

const route = useRoute()
const { t } = useI18n()
const collapsed = ref(false)
const mobileOpen = ref(false)
const isMobile = ref(false)
const period = ref(DEFAULT_PERIOD)

provide('accountingPeriod', period)

const title = computed(() =>
  typeof route.meta.titleKey === 'string'
    ? t(route.meta.titleKey)
    : t('navigation.overview'),
)

const sidebarCollapsed = computed(() =>
  isMobile.value ? !mobileOpen.value : collapsed.value,
)

function syncViewport() {
  isMobile.value = window.matchMedia('(max-width: 768px)').matches
  if (!isMobile.value) mobileOpen.value = false
}

function toggleSidebar() {
  if (isMobile.value) {
    mobileOpen.value = !mobileOpen.value
    return
  }
  collapsed.value = !collapsed.value
}

function closeMobileSidebar() {
  mobileOpen.value = false
}

onMounted(() => {
  syncViewport()
  window.addEventListener('resize', syncViewport)
})

onUnmounted(() => {
  window.removeEventListener('resize', syncViewport)
})
</script>

<template>
  <div class="shell">
    <button
      v-if="isMobile && mobileOpen"
      class="backdrop"
      type="button"
      :aria-label="t('header.closeSidebar')"
      @click="closeMobileSidebar"
    />

    <aside
      class="sidebar"
      :class="{
        'is-collapsed': collapsed && !isMobile,
        'is-open': mobileOpen,
      }"
    >
      <AppSidebar
        :collapsed="collapsed && !isMobile"
        @navigate="closeMobileSidebar"
      />
    </aside>

    <div class="workspace">
      <AppHeader
        v-model:period="period"
        :title="title"
        :sidebar-collapsed="sidebarCollapsed"
        @toggle-sidebar="toggleSidebar"
      />
      <main class="content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.shell {
  --dashboard-header-height: 64px;
  display: flex;
  min-height: 100vh;
  background: var(--color-background);
}

.sidebar {
  position: sticky;
  top: 0;
  flex-shrink: 0;
  width: 240px;
  height: 100vh;
  overflow: hidden;
  background: var(--color-sidebar);
  transition: width 0.2s ease;
}

.sidebar.is-collapsed {
  width: 64px;
}

.workspace {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.content {
  flex: 1;
  padding: 24px;
}

.backdrop {
  display: none;
}

@media (max-width: 480px) {
  .shell {
    --dashboard-header-height: 108px;
  }
}

@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    z-index: 40;
    top: var(--dashboard-header-height);
    left: 0;
    width: 240px;
    height: calc(100vh - var(--dashboard-header-height));
    transform: translateX(-100%);
    transition: transform 0.2s ease;
  }

  .sidebar.is-open {
    transform: translateX(0);
  }

  .backdrop {
    position: fixed;
    z-index: 30;
    display: block;
    inset: var(--dashboard-header-height) 0 0;
    border: 0;
    background: var(--color-overlay);
    cursor: pointer;
  }

  .content {
    padding: 16px;
  }
}
</style>
