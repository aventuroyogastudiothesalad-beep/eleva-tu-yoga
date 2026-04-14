import { useState, useCallback } from 'react'
import type { Lang, I18n } from '../types/content'

// Simple global-ish state via module-level variable + listeners
// (no need for Context overhead for a single string value)
let _lang: Lang = (localStorage.getItem('yoga_lang') as Lang) || 'it'
const _listeners = new Set<() => void>()

function setGlobalLang(lang: Lang) {
  _lang = lang
  localStorage.setItem('yoga_lang', lang)
  document.documentElement.lang = lang
  _listeners.forEach(fn => fn())
}

export function useLang() {
  const [, rerender] = useState(0)

  // Subscribe on mount, unsubscribe on unmount
  const subscribe = useCallback(() => {
    const fn = () => rerender(n => n + 1)
    _listeners.add(fn)
    return () => _listeners.delete(fn)
  }, [])

  // Run subscription
  useState(() => { const unsub = subscribe(); return unsub })

  const t = useCallback((i18n: I18n): string => i18n[_lang], [])

  return {
    lang: _lang,
    setLang: setGlobalLang,
    t,
  }
}

// Utility to translate outside React (e.g. in PDF generation)
export const translate = (i18n: I18n): string => i18n[_lang]
