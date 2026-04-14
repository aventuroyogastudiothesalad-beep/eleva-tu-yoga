import { useState, useEffect, useRef } from 'react'
import { useLang } from '../i18n/useLang'
import { useTranslate } from '../hooks/useTranslate'
import type { I18n, Lang } from '../types/content'

interface EditModalProps {
  isOpen: boolean
  label: string
  initialText: string
  sourceLang: Lang
  onSave: (translations: I18n) => void
  onClose: () => void
}

const labels = {
  it: { title: 'Modifica contenuto', sub: 'Claude tradurrà automaticamente in inglese e spagnolo.', langLabel: 'Testo in italiano', save: '✨ Salva e traduci', cancel: 'Annulla' },
  en: { title: 'Edit content', sub: 'Claude will automatically translate to Italian and Spanish.', langLabel: 'Text in English', save: '✨ Save & translate', cancel: 'Cancel' },
  es: { title: 'Editar contenido', sub: 'Claude traducirá automáticamente al italiano y al inglés.', langLabel: 'Texto en español', save: '✨ Guardar y traducir', cancel: 'Cancelar' },
}

export function EditModal({ isOpen, label, initialText, sourceLang, onSave, onClose }: EditModalProps) {
  const { lang } = useLang()
  const [text, setText] = useState(initialText)
  const { translate, status, statusLabel } = useTranslate()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const l = labels[lang]

  useEffect(() => {
    if (isOpen) {
      setText(initialText)
      setTimeout(() => textareaRef.current?.focus(), 50)
    }
  }, [isOpen, initialText])

  useEffect(() => {
    if (status === 'success') {
      setTimeout(onClose, 1200)
    }
  }, [status, onClose])

  if (!isOpen) return null

  const handleSave = () => {
    translate(text, sourceLang, (translations) => {
      onSave(translations)
    })
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') handleSave()
  }

  const isLoading = status === 'loading'

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)',
          zIndex: 1000, backdropFilter: 'blur(3px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        {/* Modal */}
        <div
          onClick={e => e.stopPropagation()}
          onKeyDown={handleKeyDown}
          style={{
            background: '#fff', borderRadius: 16, padding: '1.75rem',
            width: 560, maxWidth: '95vw', maxHeight: '85vh', overflowY: 'auto',
            boxShadow: '0 25px 60px rgba(0,0,0,.15)',
          }}
        >
          <h2 className="serif" style={{ fontSize: 18, fontWeight: 400, marginBottom: 4 }}>
            {l.title}
          </h2>
          <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
            {l.sub} <span style={{ color: 'var(--subtle)' }}>— {label}</span>
          </p>

          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 4 }}>
            {l.langLabel}
          </div>
          <textarea
            ref={textareaRef}
            value={text}
            onChange={e => setText(e.target.value)}
            rows={6}
            style={{
              width: '100%', border: '1px solid var(--border)', borderRadius: 8,
              padding: '.75rem', fontSize: 13, lineHeight: 1.7, resize: 'vertical',
              outline: 'none', color: 'var(--text)', fontFamily: 'var(--font-sans)',
              minHeight: 120,
            }}
            onFocus={e => (e.target.style.borderColor = 'var(--purple-400)')}
            onBlur={e => (e.target.style.borderColor = 'var(--border)')}
          />

          {/* Status */}
          <div style={{ fontSize: 11, color: status === 'error' ? 'var(--coral-600)' : 'var(--purple-600)', marginTop: 8, minHeight: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
            {status === 'loading' && <span className="spinner" />}
            {statusLabel[lang][status]}
          </div>

          <p style={{ fontSize: 10, color: 'var(--subtle)', marginTop: 4 }}>
            ⌘↵ / Ctrl↵ {lang === 'it' ? 'per salvare' : lang === 'en' ? 'to save' : 'para guardar'}
          </p>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 8, marginTop: '1.25rem' }}>
            <button
              onClick={onClose}
              style={{
                padding: '9px 16px', background: '#fff', color: 'var(--muted)',
                border: '1px solid var(--border)', borderRadius: 8,
                fontSize: 12, fontWeight: 500,
              }}
            >
              {l.cancel}
            </button>
            <button
              onClick={handleSave}
              disabled={isLoading || !text.trim()}
              style={{
                flex: 1, padding: '9px', background: isLoading ? 'var(--subtle)' : 'var(--purple-600)',
                color: '#fff', border: 'none', borderRadius: 8,
                fontSize: 12, fontWeight: 600, cursor: isLoading ? 'not-allowed' : 'pointer',
                transition: 'background .15s',
              }}
            >
              {isLoading ? <span className="spinner" /> : l.save}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
