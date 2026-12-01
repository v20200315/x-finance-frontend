<script setup lang="ts">
import type { Component } from 'vue'
import { nextTick, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import {
  Close,
  DataAnalysis,
  Document,
  Menu as MenuIcon,
  TrendCharts,
} from '@element-plus/icons-vue'
import LanguageSwitcher from '../components/common/LanguageSwitcher.vue'
import ThemeSwitcher from '../components/common/ThemeSwitcher.vue'
import { monthValueToDate, PREVIEW_PERIOD } from '../locales'
import { useAuthStore } from '../stores/auth'

interface Metric {
  labelKey: string
  value: number
  noteKey: string
}

interface Feature {
  titleKey: string
  descriptionKey: string
  icon: Component
}

const router = useRouter()
const auth = useAuthStore()
const { t, n, d } = useI18n()
const menuOpen = ref(false)
const previewDate = monthValueToDate(PREVIEW_PERIOD)

const metrics: Metric[] = [
  {
    labelKey: 'landing.totalAssets',
    value: 12486200,
    noteKey: 'landing.periodBalance',
  },
  {
    labelKey: 'landing.totalLiabilities',
    value: 4273800,
    noteKey: 'landing.periodBalance',
  },
  {
    labelKey: 'landing.currentRevenue',
    value: 2845600,
    noteKey: 'landing.yearToDate',
  },
  {
    labelKey: 'landing.netProfit',
    value: 618400,
    noteKey: 'landing.yearToDate',
  },
]

const features: Feature[] = [
  {
    titleKey: 'landing.accountingTitle',
    descriptionKey: 'landing.accountingDescription',
    icon: Document,
  },
  {
    titleKey: 'landing.reportingTitle',
    descriptionKey: 'landing.reportingDescription',
    icon: DataAnalysis,
  },
  {
    titleKey: 'landing.insightsTitle',
    descriptionKey: 'landing.insightsDescription',
    icon: TrendCharts,
  },
]

async function enterApplication() {
  menuOpen.value = false
  if (auth.authenticated) {
    await router.push('/dashboard')
    return
  }

  await auth.login()
}

async function scrollTo(id: string) {
  menuOpen.value = false
  await nextTick()
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve())
  })

  const target = document.getElementById(id)
  const header = document.querySelector('.header')
  if (!target || !(header instanceof HTMLElement)) return

  const top =
    target.getBoundingClientRect().top +
    window.scrollY -
    header.getBoundingClientRect().height -
    16
  window.scrollTo({ top, behavior: 'smooth' })
}
</script>

<template>
  <div class="landing">
    <header class="header">
      <div class="container header-bar">
        <a class="brand" href="#top" @click.prevent="scrollTo('top')">
          <span class="brand-mark" aria-hidden="true">X</span>
          <span>{{ t('app.name') }}</span>
        </a>

        <nav class="nav" :aria-label="t('landing.primaryNav')">
          <a href="#features" @click.prevent="scrollTo('features')">{{
            t('landing.features')
          }}</a>
          <a href="#about" @click.prevent="scrollTo('about')">{{
            t('landing.about')
          }}</a>
        </nav>

        <div class="header-actions">
          <button
            class="nav-toggle"
            type="button"
            :aria-expanded="menuOpen"
            aria-controls="mobile-nav"
            @click="menuOpen = !menuOpen"
          >
            <el-icon :size="18">
              <Close v-if="menuOpen" />
              <MenuIcon v-else />
            </el-icon>
            <span class="sr-only">{{
              menuOpen ? t('landing.closeMenu') : t('landing.openMenu')
            }}</span>
          </button>
          <ThemeSwitcher />
          <LanguageSwitcher />
          <el-button type="primary" @click="enterApplication">{{
            auth.authenticated ? t('navigation.overview') : t('auth.login')
          }}</el-button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        class="mobile-nav"
        :class="{ 'is-open': menuOpen }"
        :aria-label="t('landing.mobileNav')"
      >
        <a href="#features" @click.prevent="scrollTo('features')">{{
          t('landing.features')
        }}</a>
        <a href="#about" @click.prevent="scrollTo('about')">{{
          t('landing.about')
        }}</a>
      </nav>
    </header>

    <main id="top">
      <section class="hero">
        <div class="container hero-copy">
          <p class="eyebrow">{{ t('landing.heroEyebrow') }}</p>
          <h1>{{ t('landing.heroTitle') }}</h1>
          <p class="lede">{{ t('landing.heroDescription') }}</p>
          <div class="hero-actions">
            <el-button type="primary" size="large" @click="enterApplication">
              {{
                auth.authenticated
                  ? t('navigation.overview')
                  : t('landing.getStarted')
              }}
            </el-button>
            <el-button size="large" @click="scrollTo('features')">
              {{ t('landing.exploreFeatures') }}
            </el-button>
          </div>
        </div>
      </section>

      <section
        class="preview-section"
        :aria-label="t('landing.productPreview')"
      >
        <div class="container">
          <article class="preview">
            <header class="preview-head">
              <div>
                <h2>{{ t('landing.previewTitle') }}</h2>
                <p>
                  {{ d(previewDate, 'yearMonth') }} ·
                  {{ t('landing.sampleFigures') }}
                </p>
              </div>
              <span class="sample-tag">{{ t('landing.sampleData') }}</span>
            </header>

            <div class="metrics">
              <div
                v-for="metric in metrics"
                :key="metric.labelKey"
                class="metric"
              >
                <p class="metric-label">{{ t(metric.labelKey) }}</p>
                <p class="metric-value">{{ n(metric.value, 'currency') }}</p>
                <p class="metric-note">{{ t(metric.noteKey) }}</p>
              </div>
            </div>

            <div class="composition">
              <p class="composition-label">{{ t('landing.composition') }}</p>
              <div class="composition-track" aria-hidden="true">
                <span class="composition-assets" />
                <span class="composition-liabilities" />
              </div>
              <div class="composition-legend">
                <span
                  ><i class="swatch assets" /> {{ t('landing.assets') }}
                  {{ n(0.745, 'percent') }}</span
                >
                <span
                  ><i class="swatch liabilities" />
                  {{ t('landing.liabilities') }} {{ n(0.255, 'percent') }}</span
                >
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="features" class="section">
        <div class="container">
          <div class="section-heading">
            <h2>{{ t('landing.features') }}</h2>
            <p>{{ t('landing.featuresIntro') }}</p>
          </div>
          <div class="feature-grid">
            <article
              v-for="feature in features"
              :key="feature.titleKey"
              class="feature-card"
            >
              <span class="feature-icon">
                <el-icon :size="22">
                  <component :is="feature.icon" />
                </el-icon>
              </span>
              <h3>{{ t(feature.titleKey) }}</h3>
              <p>{{ t(feature.descriptionKey) }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="about" class="section about">
        <div class="container about-panel">
          <h2>{{ t('landing.about') }}</h2>
          <p>{{ t('landing.aboutText') }}</p>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container footer-inner">
        <div>
          <p class="footer-brand">{{ t('app.name') }}</p>
          <p class="footer-copy">{{ t('app.description') }}</p>
        </div>
        <p class="copyright">{{ t('landing.copyright') }}</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.landing {
  --navy: var(--color-text-primary);
  --muted: var(--color-text-secondary);
  --line: var(--color-border);
  --card: var(--color-card);
  --page: var(--color-background);
  --accent-soft: var(--color-active);
  min-height: 100vh;
  background: var(--page);
  color: var(--navy);
}

.container {
  width: min(1120px, calc(100% - 48px));
  margin: 0 auto;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--color-header);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(12px);
}

.header-bar {
  display: flex;
  align-items: center;
  gap: 24px;
  min-height: 68px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--navy);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.02em;
  text-decoration: none;
  white-space: nowrap;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--color-brand-mark);
  color: var(--color-on-brand);
  font-size: 14px;
  font-weight: 700;
}

.nav {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-left: 12px;
}

.nav a,
.mobile-nav a {
  color: var(--navy);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
}

.nav a:hover,
.mobile-nav a:hover {
  color: var(--color-primary);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.nav-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--navy);
  cursor: pointer;
}

.mobile-nav {
  display: none;
}

.hero {
  padding: 88px 0 28px;
}

.hero-copy {
  max-width: 760px;
}

.eyebrow {
  margin: 0 0 16px;
  color: var(--color-primary);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.hero h1 {
  max-width: 14ch;
  color: var(--navy);
  font-size: 56px;
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.08;
}

.lede {
  max-width: 62ch;
  margin: 20px 0 0;
  color: var(--muted);
  font-size: 18px;
  line-height: 1.65;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.preview-section {
  padding: 28px 0 16px;
}

.preview {
  padding: 28px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--card);
  box-shadow: var(--color-shadow);
}

.preview-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
}

.preview-head h2,
.section-heading h2,
.about-panel h2 {
  color: var(--navy);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.preview-head p,
.section-heading p,
.metric-note,
.composition-label,
.footer-copy {
  margin: 6px 0 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.6;
}

.sample-tag {
  flex-shrink: 0;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 600;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.metric {
  padding: 18px 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--color-metric);
}

.metric-label {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}

.metric-value {
  margin: 10px 0 0;
  color: var(--navy);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.2;
}

.metric-note {
  margin-top: 8px;
  font-size: 12px;
}

.composition {
  margin-top: 22px;
}

.composition-track {
  display: flex;
  height: 10px;
  margin-top: 10px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--color-track);
}

.composition-assets {
  width: 74.5%;
  background: var(--color-chart-primary);
}

.composition-liabilities {
  width: 25.5%;
  background: var(--color-chart-secondary);
}

.composition-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 10px;
  color: var(--muted);
  font-size: 13px;
}

.composition-legend span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.swatch {
  width: 8px;
  height: 8px;
  border-radius: 99px;
}

.swatch.assets {
  background: var(--color-chart-primary);
}

.swatch.liabilities {
  background: var(--color-chart-secondary);
}

.section {
  padding: 72px 0;
  scroll-margin-top: 84px;
}

.section-heading {
  max-width: 560px;
  margin-bottom: 28px;
}

.section-heading h2,
.about-panel h2 {
  font-size: 32px;
  letter-spacing: -0.03em;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.feature-card {
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--card);
  box-shadow: var(--color-shadow-soft);
}

.feature-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin-bottom: 18px;
  border-radius: 12px;
  background: var(--accent-soft);
  color: var(--color-primary);
}

.feature-card h3 {
  color: var(--navy);
  font-size: 18px;
  font-weight: 600;
}

.feature-card p,
.about-panel p {
  margin: 10px 0 0;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.65;
}

.about-panel {
  max-width: 760px;
  padding: 36px 40px;
  border: 1px solid var(--line);
  border-left: 3px solid var(--color-primary);
  border-radius: 16px;
  background: var(--card);
}

.footer {
  background: var(--color-sidebar);
  color: var(--color-sidebar-text);
}

.footer-inner {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding: 40px 0;
}

.footer-brand {
  margin: 0;
  color: var(--color-on-sidebar);
  font-size: 16px;
  font-weight: 600;
}

.footer-copy {
  max-width: 42ch;
  color: var(--color-sidebar-muted);
}

.copyright {
  margin: 0;
  color: var(--color-sidebar-muted);
  font-size: 13px;
  white-space: nowrap;
}

@media (max-width: 900px) {
  .metrics,
  .feature-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }

  .hero h1 {
    font-size: 44px;
  }
}

@media (max-width: 720px) {
  .container {
    width: min(1120px, calc(100% - 32px));
  }

  .nav {
    display: none;
  }

  .nav-toggle {
    display: inline-flex;
  }

  .mobile-nav {
    display: none;
    flex-direction: column;
    gap: 4px;
    padding: 0 16px 12px;
  }

  .mobile-nav.is-open {
    display: flex;
  }

  .mobile-nav a {
    padding: 12px 8px;
    border-radius: 8px;
  }

  .mobile-nav a:hover {
    background: var(--accent-soft);
  }

  .hero {
    padding: 48px 0 12px;
  }

  .hero h1 {
    max-width: none;
    font-size: 34px;
  }

  .lede {
    font-size: 16px;
  }

  .preview {
    padding: 18px;
  }

  .metrics {
    grid-template-columns: 1fr;
  }

  .metric-value {
    font-size: 20px;
  }

  .section {
    padding: 48px 0;
  }

  .section-heading h2,
  .about-panel h2 {
    font-size: 26px;
  }

  .about-panel {
    padding: 24px;
  }

  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
  }

  .copyright {
    white-space: normal;
  }
}
</style>
