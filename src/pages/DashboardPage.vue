<script setup lang="ts">
import { computed, inject, type Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { DEFAULT_PERIOD, monthValueToDate } from '../locales'

const period = inject<Ref<string>>('accountingPeriod')
const { t, d } = useI18n()

const periodLabel = computed(() =>
  d(monthValueToDate(period?.value ?? DEFAULT_PERIOD), 'yearMonth'),
)
</script>

<template>
  <section class="welcome">
    <h1>{{ t('dashboard.welcome') }}</h1>
    <p>{{ t('dashboard.description') }}</p>
    <p class="period">
      {{ t('dashboard.currentPeriod', { period: periodLabel }) }}
    </p>
  </section>
</template>

<style scoped>
.welcome {
  max-width: 720px;
  padding: 28px 32px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-card);
}

.welcome h1 {
  color: var(--color-text-primary);
  font-size: 28px;
  letter-spacing: -0.03em;
}

.welcome p {
  margin: 10px 0 0;
  color: var(--color-text-secondary);
  font-size: 15px;
  line-height: 1.6;
}

.period {
  color: var(--color-text-primary);
  font-weight: 600;
}

@media (max-width: 768px) {
  .welcome {
    padding: 22px 18px;
  }

  .welcome h1 {
    font-size: 24px;
  }
}
</style>
