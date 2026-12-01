<script setup lang="ts">
import { ArrowDown } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '../../stores/auth'
import { useUserStore } from '../../stores/user'

const auth = useAuthStore()
const user = useUserStore()
const { t } = useI18n()

const displayName = computed(
  () =>
    auth.userInfo?.displayName ||
    auth.userInfo?.username ||
    auth.userInfo?.email ||
    t('userProfile.unknownUser'),
)

const initials = computed(() => {
  const parts = displayName.value.trim().split(/\s+/).filter(Boolean)
  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
})

async function onCommand(command: string | number | Record<string, unknown>) {
  const key = String(command)
  if (key === 'sign-out') {
    user.clearProfile()
    await auth.logout()
    return
  }

  const label =
    key === 'profile'
      ? t('userProfile.profile')
      : t('userProfile.accountSettings')
  ElMessage.info(t('header.notAvailable', { action: label }))
}
</script>

<template>
  <el-dropdown trigger="click" @command="onCommand">
    <button
      class="user-trigger"
      type="button"
      :aria-label="t('header.account')"
    >
      <el-avatar :size="32">{{ initials || '?' }}</el-avatar>
      <span class="user-label">{{ displayName }}</span>
      <el-icon class="user-caret"><ArrowDown /></el-icon>
    </button>

    <template #dropdown>
      <el-dropdown-menu class="profile-menu">
        <div class="profile-summary">
          <el-avatar :size="40">{{ initials || '?' }}</el-avatar>
          <div class="profile-details">
            <strong>{{ displayName }}</strong>
            <span v-if="auth.userInfo?.username">
              {{ auth.userInfo.username }}
            </span>
            <span v-if="auth.userInfo?.email">{{ auth.userInfo.email }}</span>
          </div>
        </div>
        <el-dropdown-item command="profile">
          {{ t('userProfile.profile') }}
        </el-dropdown-item>
        <el-dropdown-item command="settings">
          {{ t('userProfile.accountSettings') }}
        </el-dropdown-item>
        <el-dropdown-item command="sign-out" divided>
          {{ t('userProfile.signOut') }}
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<style scoped>
.user-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  max-width: 240px;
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
  overflow: hidden;
  font-size: 14px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-caret {
  flex-shrink: 0;
  color: var(--color-text-secondary);
}

.profile-menu {
  min-width: 240px;
}

.profile-summary {
  display: flex;
  gap: 12px;
  padding: 10px 16px 14px;
}

.profile-details {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 3px;
}

.profile-details strong,
.profile-details span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.profile-details strong {
  color: var(--color-text-primary);
  font-size: 14px;
}

.profile-details span {
  color: var(--color-text-secondary);
  font-size: 12px;
}

@media (max-width: 768px) {
  .user-label,
  .user-caret {
    display: none;
  }
}
</style>
