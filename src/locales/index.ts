import { createI18n } from 'vue-i18n'
import enUS from './messages/en-US'
import zhCN from './messages/zh-CN'

export const LOCALE_STORAGE_KEY = 'x-finance-locale'
export const SUPPORTED_LOCALES = ['zh-CN', 'en-US'] as const
export const DEFAULT_LOCALE = 'zh-CN'
export const DEFAULT_PERIOD = '2026-11'
export const PREVIEW_PERIOD = '2026-03'
export const ACCOUNTING_PERIODS = [
  '2026-09',
  '2026-10',
  '2026-11',
  '2026-12',
] as const

export type AppLocale = (typeof SUPPORTED_LOCALES)[number]

const datetimeFormats = {
  'zh-CN': {
    yearMonth: {
      year: 'numeric',
      month: 'long',
    },
  },
  'en-US': {
    yearMonth: {
      year: 'numeric',
      month: 'long',
    },
  },
} as const

const numberFormats = {
  'zh-CN': {
    currency: {
      style: 'currency',
      currency: 'CNY',
      maximumFractionDigits: 0,
    },
    percent: {
      style: 'percent',
      maximumFractionDigits: 1,
    },
  },
  'en-US': {
    currency: {
      style: 'currency',
      currency: 'CNY',
      maximumFractionDigits: 0,
    },
    percent: {
      style: 'percent',
      maximumFractionDigits: 1,
    },
  },
} as const

export function isAppLocale(value: unknown): value is AppLocale {
  return SUPPORTED_LOCALES.some((locale) => locale === value)
}

export function readStoredLocale(): AppLocale {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY)
    return isAppLocale(stored) ? stored : DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

export function monthValueToDate(value: string): Date {
  const [year, month] = value.split('-').map(Number)
  return new Date(year || 2026, (month || 1) - 1, 1)
}

export const i18n = createI18n<false>({
  legacy: false,
  locale: readStoredLocale(),
  fallbackLocale: DEFAULT_LOCALE,
  messages: {
    'zh-CN': zhCN,
    'en-US': enUS,
  },
  datetimeFormats,
  numberFormats,
})

export function setLocale(locale: AppLocale) {
  i18n.global.locale.value = locale
  document.documentElement.lang = locale

  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Ignore storage failures so the interface can still change.
  }
}

document.documentElement.lang = readStoredLocale()
