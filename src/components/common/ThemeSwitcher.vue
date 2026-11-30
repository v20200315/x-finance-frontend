<script setup lang="ts">
import { Moon, Sunny } from '@element-plus/icons-vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTheme } from '../../composables/useTheme'

const { t } = useI18n()
const { isDark, toggle } = useTheme()

const label = computed(() =>
  isDark.value ? t('theme.switchToLight') : t('theme.switchToDark'),
)
</script>

<template>
  <el-tooltip :content="label" placement="bottom">
    <button
      class="theme-switcher"
      type="button"
      :aria-label="label"
      @click="toggle"
    >
      <el-icon :size="16">
        <Sunny v-if="isDark" />
        <Moon v-else />
      </el-icon>
    </button>
  </el-tooltip>
</template>

<style scoped>
.theme-switcher {
  display: inline-flex;
  flex: 0 0 32px;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--color-text-primary);
  cursor: pointer;
}

.theme-switcher:hover {
  border-color: var(--color-control-border-hover);
  background: var(--color-hover);
}
</style>
