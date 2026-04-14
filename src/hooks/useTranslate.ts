import { useState } from 'react'
import type { I18n, Lang } from '../types/content'

type TranslateStatus = 'idle' | 'loading' | 'success' | 'error'

interface TranslateResult {
  translations: Partial<I18n>
  error?: string
}

// ─── Core API call ────────────────────────────────────────────────────────────

async function callClaudeTranslate(
  text: string,
  sourceLang: Lang
): Promise<TranslateResult> {
  const langNames: Record<Lang, string> = {
    it: 'Italian',
    en: 'English',
    es: 'Spanish',
  }

  const prompt = `You are a precise yoga instructor and translator. 
The following text is in ${langNames[sourceLang]}. 
Translate it accurately to all three languages: Italian, English, and Spanish.

Preserve:
- The meaning and tone (warm, professional, yoga-focused)
- Any HTML tags (<strong>, <em>, <br>)
- Yoga terminology in Sanskrit (do not translate Sanskrit pose names)
- Line breaks represented as \\n

Original text (${langNames[sourceLang]}):
${text}

Respond ONLY with a valid JSON object, no markdown, no backticks, no explanation:
{"it":"[Italian]","en":"[English]","es":"[Spanish]"}`

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1500,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`)
  }

  const data = await response.json()
  const raw = (data.content as { type: string; text: string }[])
    .map(b => b.text || '')
    .join('')
    .replace(/```json|```/g, '')
    .trim()

  const parsed: I18n = JSON.parse(raw)
  return { translations: parsed }
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useTranslate() {
  const [status, setStatus] = useState<TranslateStatus>('idle')
  const [error, setError] = useState<string | null>(null)

  const translate = async (
    text: string,
    sourceLang: Lang,
    onSuccess: (translations: I18n) => void
  ) => {
    setStatus('loading')
    setError(null)

    try {
      const result = await callClaudeTranslate(text, sourceLang)
      if (result.translations.it && result.translations.en && result.translations.es) {
        onSuccess(result.translations as I18n)
        setStatus('success')
        setTimeout(() => setStatus('idle'), 2000)
      } else {
        throw new Error('Incomplete translation response')
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(msg)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  const statusLabel: Record<Lang, Record<TranslateStatus, string>> = {
    it: {
      idle: '',
      loading: 'Traduzione in corso con Claude…',
      success: '✓ Tradotto in tutte le lingue!',
      error: '⚠ Errore. Contenuto salvato solo nella lingua corrente.',
    },
    en: {
      idle: '',
      loading: 'Translating with Claude…',
      success: '✓ Translated to all languages!',
      error: '⚠ Error. Content saved in current language only.',
    },
    es: {
      idle: '',
      loading: 'Traduciendo con Claude…',
      success: '✓ ¡Traducido a todos los idiomas!',
      error: '⚠ Error. Contenido guardado solo en el idioma actual.',
    },
  }

  return { translate, status, error, statusLabel }
}
