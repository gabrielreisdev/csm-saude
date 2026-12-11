import { ref } from 'vue'

const STORAGE_KEY = 'cookiesPolicy'
const PREFS_KEY = 'csmCookiesPrefs'

const defaultPrefs = {
  essential: true,
  analytics: true,
  personalization: true,
}

function loadSavedPrefs() {
  if (typeof window === 'undefined') return { ...defaultPrefs }
  try {
    const raw = localStorage.getItem(PREFS_KEY)
    if (!raw) return { ...defaultPrefs }
    const parsed = JSON.parse(raw)
    return {
      essential: true,
      analytics: Boolean(parsed.analytics),
      personalization: Boolean(parsed.personalization),
    }
  } catch {
    return { ...defaultPrefs }
  }
}

const showCookieBanner = ref(false)
const isCookieDialogOpen = ref(false)
const cookiePrefs = ref(loadSavedPrefs())

export function useCookiesModal() {
  function initCookieBanner() {
    if (typeof window === 'undefined') return
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null || saved === 'false') {
      setTimeout(() => {
        if (localStorage.getItem(STORAGE_KEY) === null) {
          showCookieBanner.value = true
        }
      }, 2200)
    }
  }

  function openCookiePreferences() {
    isCookieDialogOpen.value = true
  }

  function persistPrefs(status, prefs) {
    localStorage.setItem(STORAGE_KEY, status)
    localStorage.setItem(PREFS_KEY, JSON.stringify({ ...prefs, essential: true }))
    cookiePrefs.value = { ...prefs, essential: true }
    showCookieBanner.value = false
    isCookieDialogOpen.value = false
  }

  function acceptAllCookies() {
    persistPrefs('true', { essential: true, analytics: true, personalization: true })
  }

  function rejectOptionalCookies() {
    persistPrefs('false', { essential: true, analytics: false, personalization: false })
  }

  function saveCookiePreferences() {
    persistPrefs('true', cookiePrefs.value)
  }

  return {
    showCookieBanner,
    isCookieDialogOpen,
    cookiePrefs,
    initCookieBanner,
    openCookiePreferences,
    acceptAllCookies,
    rejectOptionalCookies,
    saveCookiePreferences,
  }
}
