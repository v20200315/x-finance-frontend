<script setup lang="ts">
import { computed, inject, type Ref } from 'vue'

const period = inject<Ref<string>>('accountingPeriod')
const periodLabel = computed(() => period?.value ?? 'November 2026')
</script>

<template>
  <section class="welcome">
    <h1>Welcome to X Finance</h1>
    <p>Your financial management workspace.</p>
    <p class="period">Accounting period: {{ periodLabel }}</p>
  </section>
</template>

<style scoped>
.welcome {
  max-width: 720px;
  padding: 28px 32px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: #fff;
}

.welcome h1 {
  color: #10243f;
  font-size: 28px;
  letter-spacing: -0.03em;
}

.welcome p {
  margin: 10px 0 0;
  color: #5c6b80;
  font-size: 15px;
  line-height: 1.6;
}

.period {
  color: #10243f;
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
