<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterView } from 'vue-router'
import en from 'element-plus/es/locale/lang/en'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { useAuthStore } from './stores/auth'

const { locale, t } = useI18n()
const auth = useAuthStore()

const elementLocale = computed(() => (locale.value === 'en-US' ? en : zhCn))
</script>

<template>
  <el-config-provider :locale="elementLocale">
    <div v-if="auth.initializing" class="auth-state">
      {{ t('auth.authenticationInitializing') }}
    </div>
    <template v-else>
      <el-alert
        v-if="auth.error"
        class="auth-alert"
        :title="t(`auth.${auth.error}`)"
        type="error"
        show-icon
        closable
        @close="auth.error = null"
      />
      <RouterView />
    </template>
  </el-config-provider>
</template>

<style scoped>
.auth-state {
  display: grid;
  min-height: 100vh;
  place-items: center;
  background: var(--color-background);
  color: var(--color-text-secondary);
}

.auth-alert {
  position: fixed;
  z-index: 100;
  top: 12px;
  left: 50%;
  width: min(520px, calc(100% - 24px));
  transform: translateX(-50%);
}
</style>
