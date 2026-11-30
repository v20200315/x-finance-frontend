<script setup lang="ts">
import {
  ArrowDown,
  Bell,
  Expand,
  Fold,
  UserFilled,
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

defineProps<{
  title: string
  sidebarCollapsed: boolean
}>()

const emit = defineEmits<{
  toggleSidebar: []
}>()

const period = defineModel<string>('period', { required: true })

const periods = [
  'September 2026',
  'October 2026',
  'November 2026',
  'December 2026',
]

function onNotifications() {
  ElMessage.info('No new notifications.')
}

function onUserCommand(command: string | number | Record<string, unknown>) {
  const labels: Record<string, string> = {
    profile: 'Profile',
    settings: 'Account Settings',
    'sign-out': 'Sign Out',
  }
  const label = labels[String(command)] ?? 'This action'
  ElMessage.info(`${label} is not available yet.`)
}
</script>

<template>
  <header class="header">
    <div class="header-start">
      <button
        class="icon-button"
        type="button"
        :aria-label="sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'"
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
      <el-select
        v-model="period"
        class="period-select"
        aria-label="Accounting period"
      >
        <el-option
          v-for="item in periods"
          :key="item"
          :label="item"
          :value="item"
        />
      </el-select>

      <button
        class="icon-button"
        type="button"
        aria-label="Notifications"
        @click="onNotifications"
      >
        <el-icon :size="18"><Bell /></el-icon>
      </button>

      <el-dropdown trigger="click" @command="onUserCommand">
        <button class="user-trigger" type="button" aria-label="Account menu">
          <el-avatar :size="32" :icon="UserFilled" />
          <span class="user-label">Account</span>
          <el-icon class="user-caret"><ArrowDown /></el-icon>
        </button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">Profile</el-dropdown-item>
            <el-dropdown-item command="settings"
              >Account Settings</el-dropdown-item
            >
            <el-dropdown-item command="sign-out" divided
              >Sign Out</el-dropdown-item
            >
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
  background: #fff;
}

.header-start,
.header-end {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.header-end {
  flex-shrink: 0;
}

.title {
  margin: 0;
  overflow: hidden;
  color: #10243f;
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
  background: #fff;
  color: #10243f;
  cursor: pointer;
}

.icon-button:hover {
  border-color: #c9d2e0;
  background: #f7f8fb;
}

.period-select {
  width: 168px;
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
  color: #10243f;
  cursor: pointer;
}

.user-trigger:hover {
  background: #f4f6f9;
}

.user-label {
  font-size: 14px;
  font-weight: 600;
}

.user-caret {
  color: #6b7c90;
}

@media (max-width: 768px) {
  .header {
    padding: 0 12px;
  }

  .user-label,
  .user-caret {
    display: none;
  }

  .period-select {
    width: 136px;
  }
}
</style>
