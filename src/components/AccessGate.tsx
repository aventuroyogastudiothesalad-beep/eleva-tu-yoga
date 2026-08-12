import { useState, type FormEvent, type ReactNode } from 'react'

// ─── Codici di accesso validi ──────────────────────────────────────────────
// Aggiungi/cambia qui i codici che dai ai clienti dopo l'acquisto.
// Non case-sensitive (viene confrontato in maiuscolo).
const VALID_CODES = ['ELEVATU2026']

const STORAGE_KEY = 'yoga_access_granted'

export function AccessGate({ children }: { children: ReactNode }) {
  const [granted, setGranted] = useState(() => localStorage.getItem(STORAGE_KEY) === '1')
  const [code, setCode] = useState('')
  const [error, setError] = useState(false)

  if (granted) return <>{children}</>

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (VALID_CODES.includes(code.trim().toUpperCase())) {
      localStorage.setItem(STORAGE_KEY, '1')
      setGranted(true)
    } else {
      setError(true)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--stone)', padding: '1.5rem' }}>
      <form onSubmit={submit} style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 16, padding: '2.25rem 2rem', maxWidth: 360, width: '100%', textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,.06)' }}>
        <div style={{ fontSize: 10, letterSpacing: '.2em', color: 'var(--subtle)', textTransform: 'uppercase', fontWeight: 500 }}>e l e v a &nbsp; t u</div>
        <div className="serif" style={{ fontSize: 20, color: 'var(--text)', marginTop: 2, marginBottom: 16 }}>Yoga 1:1</div>
        <h1 className="serif" style={{ fontSize: 22, marginBottom: 10 }}>Contenuto riservato</h1>
        <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          Inserisci il codice di accesso ricevuto dopo l'acquisto.
        </p>
        <input
          type="text"
          value={code}
          onChange={e => { setCode(e.target.value); setError(false) }}
          placeholder="Codice di accesso"
          autoFocus
          style={{ width: '100%', border: `1px solid ${error ? 'var(--coral-600)' : 'var(--border)'}`, borderRadius: 8, padding: '10px 12px', fontSize: 14, textAlign: 'center', outline: 'none', marginBottom: 10, fontFamily: 'var(--font-sans)' }}
        />
        {error && (
          <div style={{ fontSize: 12, color: 'var(--coral-600)', marginBottom: 10 }}>
            Codice non valido, riprova.
          </div>
        )}
        <button type="submit" style={{ width: '100%', padding: '10px', background: 'var(--purple-600)', color: '#fff', border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
          Sblocca
        </button>
        <p style={{ fontSize: 11, color: 'var(--subtle)', marginTop: '1.5rem', lineHeight: 1.6 }}>
          Non hai ancora acquistato l'accesso? Scrivimi via email a{' '}
          <a href="mailto:aventuroyogastudio.thesalad@gmail.com" style={{ color: 'var(--purple-600)', textDecoration: 'underline' }}>
            aventuroyogastudio.thesalad@gmail.com
          </a>{' '}
          o su Instagram{' '}
          <a href="https://instagram.com/eleva_yoga" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--purple-600)', textDecoration: 'underline' }}>
            @eleva_yoga
          </a>
        </p>
      </form>
    </div>
  )
}
