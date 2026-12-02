import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const modules = import.meta.glob('./locales/*.json', { eager: true })
const resources = {}
for (const [p, m] of Object.entries(modules)) {
  const code = p.match(/\/([\w-]+)\.json$/)[1]
  resources[code] = { translation: m.default }
}
const lng = new URLSearchParams(location.search).get('lang') || 'en'
i18n.use(initReactI18next).init({ resources, lng, fallbackLng: 'en', interpolation: { escapeValue: false } })
export default i18n
