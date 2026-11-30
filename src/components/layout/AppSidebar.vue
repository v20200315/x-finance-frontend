<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import {
  Collection,
  DataAnalysis,
  DataLine,
  Document,
  Memo,
  Notebook,
  Odometer,
  Setting,
  TrendCharts,
} from '@element-plus/icons-vue'

interface MenuExpose {
  updateActiveIndex: (index: string) => void
}

defineProps<{
  collapsed: boolean
}>()

const emit = defineEmits<{
  navigate: []
}>()

const route = useRoute()
const router = useRouter()
const { t, locale } = useI18n()
const menuRef = ref<MenuExpose | null>(null)

const activeMenu = computed(() =>
  route.path === '/dashboard' ? '/dashboard' : route.path,
)

function onSelect(index: string) {
  if (index.startsWith('/')) {
    void router.push(index)
  } else {
    void nextTick(() => {
      menuRef.value?.updateActiveIndex(activeMenu.value)
    })
  }
  emit('navigate')
}
</script>

<template>
  <div class="sidebar-inner">
    <router-link class="brand" to="/dashboard" @click="emit('navigate')">
      <span class="brand-mark" aria-hidden="true">X</span>
      <span v-show="!collapsed" class="brand-text">
        <span class="brand-name">{{ t('app.name') }}</span>
        <span class="brand-subtitle">{{ t('app.subtitle') }}</span>
      </span>
    </router-link>

    <el-menu
      ref="menuRef"
      :key="locale"
      class="menu"
      :collapse="collapsed"
      :collapse-transition="false"
      :default-active="activeMenu"
      @select="onSelect"
    >
      <el-menu-item index="/dashboard">
        <el-icon><Odometer /></el-icon>
        <template #title>{{ t('navigation.overview') }}</template>
      </el-menu-item>

      <el-sub-menu index="accounting">
        <template #title>
          <el-icon><Notebook /></el-icon>
          <span>{{ t('navigation.accounting') }}</span>
        </template>
        <el-menu-item index="vouchers">
          <el-icon><Document /></el-icon>
          <template #title>{{ t('navigation.vouchers') }}</template>
        </el-menu-item>
        <el-menu-item index="subjects">
          <el-icon><Collection /></el-icon>
          <template #title>{{ t('navigation.accountingSubjects') }}</template>
        </el-menu-item>
        <el-menu-item index="ledger">
          <el-icon><Memo /></el-icon>
          <template #title>{{ t('navigation.generalLedger') }}</template>
        </el-menu-item>
        <el-menu-item index="trial-balance">
          <el-icon><DataAnalysis /></el-icon>
          <template #title>{{ t('navigation.trialBalance') }}</template>
        </el-menu-item>
      </el-sub-menu>

      <el-sub-menu index="reports">
        <template #title>
          <el-icon><DataLine /></el-icon>
          <span>{{ t('navigation.financialReports') }}</span>
        </template>
        <el-menu-item index="balance-sheet">
          <el-icon><DataAnalysis /></el-icon>
          <template #title>{{ t('navigation.balanceSheet') }}</template>
        </el-menu-item>
        <el-menu-item index="income-statement">
          <el-icon><TrendCharts /></el-icon>
          <template #title>{{ t('navigation.incomeStatement') }}</template>
        </el-menu-item>
      </el-sub-menu>

      <el-menu-item index="settings">
        <el-icon><Setting /></el-icon>
        <template #title>{{ t('navigation.settings') }}</template>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<style scoped>
.sidebar-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--color-sidebar);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 64px;
  padding: 0 16px;
  color: var(--color-on-sidebar);
  text-decoration: none;
}

.brand-mark {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--color-primary);
  color: var(--color-on-brand);
  font-size: 15px;
  font-weight: 700;
}

.brand-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.brand-name {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.brand-subtitle {
  margin-top: 2px;
  color: var(--color-sidebar-muted);
  font-size: 12px;
  line-height: 1.2;
}

.menu {
  flex: 1;
  width: 100%;
  overflow-y: auto;
  border-right: none;
  --el-menu-bg-color: var(--color-sidebar);
  --el-menu-text-color: var(--color-sidebar-text);
  --el-menu-hover-text-color: var(--color-on-sidebar);
  --el-menu-active-color: var(--color-on-sidebar);
  --el-menu-hover-bg-color: var(--color-sidebar-hover);
  background-color: var(--color-sidebar);
}

.menu:not(.el-menu--collapse) {
  width: 240px;
}

.sidebar-inner :deep(.el-menu-item),
.sidebar-inner :deep(.el-sub-menu__title) {
  height: 44px;
  line-height: 44px;
}

.sidebar-inner :deep(.el-menu-item.is-active) {
  background-color: var(--color-sidebar-active) !important;
  box-shadow: inset 3px 0 0 var(--color-primary);
}

.sidebar-inner :deep(.el-menu-item:hover),
.sidebar-inner :deep(.el-sub-menu__title:hover) {
  background-color: var(--color-sidebar-hover) !important;
}
</style>
