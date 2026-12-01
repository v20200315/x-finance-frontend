<script setup lang="ts">
import { computed, inject, onMounted, type Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { DEFAULT_PERIOD, monthValueToDate } from '../locales'
import { useUserStore } from '../stores/user'

const period = inject<Ref<string>>('accountingPeriod')
const { t, d } = useI18n()
const user = useUserStore()

const periodLabel = computed(() =>
  d(monthValueToDate(period?.value ?? DEFAULT_PERIOD), 'yearMonth'),
)

onMounted(() => {
  void user.fetchCurrentUser()
})
</script>

<template>
  <div class="dashboard">
    <section class="welcome">
      <h1>{{ t('dashboard.welcome') }}</h1>
      <p>{{ t('dashboard.description') }}</p>
      <p class="period">
        {{ t('dashboard.currentPeriod', { period: periodLabel }) }}
      </p>
    </section>

    <section class="profile-card">
      <h2>{{ t('dashboard.backendProfile') }}</h2>

      <el-skeleton v-if="user.loading" :rows="4" animated />

      <div v-else-if="user.error" class="profile-error">
        <el-alert
          :title="t(`dashboard.userErrors.${user.error}`)"
          type="error"
          show-icon
          :closable="false"
        />
        <el-button @click="user.fetchCurrentUser">
          {{ t('dashboard.retry') }}
        </el-button>
      </div>

      <dl v-else-if="user.profile" class="profile-fields">
        <div>
          <dt>{{ t('dashboard.userId') }}</dt>
          <dd>{{ user.profile.userId }}</dd>
        </div>
        <div>
          <dt>{{ t('dashboard.username') }}</dt>
          <dd>{{ user.profile.username || t('dashboard.unavailable') }}</dd>
        </div>
        <div>
          <dt>{{ t('dashboard.email') }}</dt>
          <dd>{{ user.profile.email || t('dashboard.unavailable') }}</dd>
        </div>
        <div>
          <dt>{{ t('dashboard.issuer') }}</dt>
          <dd>{{ user.profile.issuer || t('dashboard.unavailable') }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.dashboard {
  display: grid;
  max-width: 720px;
  gap: 20px;
}

.welcome {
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

.profile-card {
  padding: 28px 32px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-card);
}

.profile-card h2 {
  margin-bottom: 20px;
  color: var(--color-text-primary);
  font-size: 20px;
  letter-spacing: -0.02em;
}

.profile-error {
  display: grid;
  justify-items: start;
  gap: 12px;
}

.profile-fields {
  display: grid;
  gap: 0;
  margin: 0;
}

.profile-fields div {
  display: grid;
  grid-template-columns: minmax(120px, 0.4fr) minmax(0, 1fr);
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-border);
}

.profile-fields div:last-child {
  border-bottom: 0;
}

.profile-fields dt {
  color: var(--color-text-secondary);
  font-size: 14px;
}

.profile-fields dd {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
  color: var(--color-text-primary);
  font-size: 14px;
  font-weight: 500;
}

@media (max-width: 768px) {
  .welcome,
  .profile-card {
    padding: 22px 18px;
  }

  .welcome h1 {
    font-size: 24px;
  }

  .profile-fields div {
    grid-template-columns: 1fr;
    gap: 5px;
  }
}
</style>
