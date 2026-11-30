<script setup lang="ts">
import {
  ArrowDown,
  Bell,
  Expand,
  Fold,
  UserFilled,
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'
import LanguageSwitcher from '../common/LanguageSwitcher.vue'
import ThemeSwitcher from '../common/ThemeSwitcher.vue'
import { ACCOUNTING_PERIODS, monthValueToDate } from '../../locales'

defineProps<{
  title: string
  sidebarCollapsed: boolean
}>()

const emit = defineEmits<{
  toggleSidebar: []
}>()

const period = defineModel<string>('period', { required: true })
const { t, d } = useI18n()

function periodLabel(value: string) {
  return d(monthValueToDate(value), 'yearMonth')
}

function onNotifications() {
  ElMessage.info(t('header.noNotifications'))
}

function onUserCommand(command: string | number | Record<string, unknown>) {
  const key = String(command)
  const label =
    key === 'profile'
      ? t('header.profile')
      : key === 'settings'
        ? t('header.accountSettings')
        : key === 'sign-out'
          ? t('header.signOut')
          : t('common.actions')
  ElMessage.info(t('header.notAvailable', { action: label }))
}
</script>

<template>
  <header class="header">
    <div class="header-start">
      <button
        class="icon-button"
        type="button"
        :aria-label="
          sidebarCollapsed
            ? t('header.expandSidebar')
            : t('header.collapseSidebar')
        "
        @click="emit('toggleSidebar')"
      >
        <el-icon :size="18">
          <Expand v-if="sidebarCollapsed" />
          <Fold v-else />
        </el-icon>
      </button>
      <p class="title">{{ title }}</p>
    </div>

    <div class="header-end">
      <ThemeSwitcher />
      <LanguageSwitcher />

      <el-select
        v-model="period"
        class="period-select"
        :aria-label="t('header.currentPeriod')"
      >
        <el-option
          v-for="item in ACCOUNTING_PERIODS"
          :key="item"
          :label="periodLabel(item)"
          :value="item"
        />
      </el-select>

      <button
        class="icon-button"
        type="button"
        :aria-label="t('header.notifications')"
        @click="onNotifications"
      >
        <el-icon :size="18"><Bell /></el-icon>
      </button>

      <el-dropdown trigger="click" @command="onUserCommand">
        <button
          class="user-trigger"
          type="button"
          :aria-label="t('header.account')"
        >
          <el-avatar :size="32" :icon="UserFilled" />
          <span class="user-label">{{ t('header.account') }}</span>
          <el-icon class="user-caret"><ArrowDown /></el-icon>
        </button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">{{
              t('header.profile')
            }}</el-dropdown-item>
            <el-dropdown-item command="settings">{{
              t('header.accountSettings')
            }}</el-dropdown-item>
            <el-dropdown-item command="sign-out" divided>{{
              t('header.signOut')
            }}</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 64px;
  padding: 0 20px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
}

.header-start,
.header-end {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.header-start {
  flex: 0 0 auto;
}

.header-end {
  flex: 1 1 auto;
  justify-content: flex-end;
}

.title {
  margin: 0;
  overflow: hidden;
  color: var(--color-text-primary);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.02em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--color-text-primary);
  cursor: pointer;
}

.icon-button:hover {
  border-color: var(--color-control-border-hover);
  background: var(--color-hover);
}

.period-select {
  width: 180px;
  min-width: 0;
  flex: 0 1 180px;
}

.user-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 8px 0 4px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--color-text-primary);
  cursor: pointer;
}

.user-trigger:hover {
  background: var(--color-hover);
}

.user-label {
  font-size: 14px;
  font-weight: 600;
}

.user-caret {
  color: var(--color-text-secondary);
}

@media (max-width: 768px) {
  .header {
    gap: 8px;
    padding: 0 10px;
  }

  .header-start,
  .header-end {
    gap: 6px;
  }

  .user-label,
  .user-caret {
    display: none;
  }

  .period-select {
    width: 156px;
    flex-basis: 156px;
  }
}

@media (max-width: 480px) {
  .header {
    height: auto;
    flex-wrap: wrap;
    row-gap: 8px;
    padding: 8px 12px 10px;
  }

  .header-start,
  .header-end {
    flex: 1 1 100%;
  }

  .header-end {
    justify-content: flex-start;
  }

  .period-select {
    flex: 0 0 156px;
  }
}
</style>
