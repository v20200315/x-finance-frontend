<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { isAppLocale, setLocale } from '../../locales'

const { locale, t } = useI18n()

function onChange(value: string | number | boolean) {
  if (isAppLocale(value)) setLocale(value)
}
</script>

<template>
  <el-select
    class="language-switcher"
    :model-value="locale"
    :aria-label="t('common.language')"
    @change="onChange"
  >
    <el-option label="简体中文" value="zh-CN" />
    <el-option label="English" value="en-US" />
  </el-select>
</template>

<style scoped>
.language-switcher {
  width: 118px;
  min-width: 0;
  flex: 0 1 118px;
}

@media (max-width: 768px) {
  .language-switcher {
    width: 108px;
    flex-basis: 108px;
  }
}

@media (max-width: 480px) {
  .language-switcher {
    flex: 0 0 108px;
  }
}
</style>
