import { useState, type ReactNode } from 'react'
import { useLang } from '../i18n/useLang'
import type { I18n, TimelineItem } from '../types/content'

// ─── PageHeader ───────────────────────────────────────────────────────────────

interface PageHeaderProps {
  tag: I18n
  title: I18n
  description: I18n
}
export function PageHeader({ tag, title, description }: PageHeaderProps) {
  const { t } = useLang()
  return (
    <div style={{ marginBottom: '2rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--border)' }}>
      <div className="tag">{t(tag)}</div>
      <h1 className="serif" style={{ fontSize: 26, fontWeight: 400, color: 'var(--text)', lineHeight: 1.2 }}>
        {t(title)}
      </h1>
      <p style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 6, lineHeight: 1.65 }}>
        {t(description)}
      </p>
    </div>
  )
}

// ─── SectionTitle ─────────────────────────────────────────────────────────────

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="serif" style={{ fontSize: 16, fontWeight: 400, color: 'var(--text)', margin: '1.75rem 0 .85rem' }}>
      {children}
    </h2>
  )
}

// ─── Accordion ────────────────────────────────────────────────────────────────

interface AccordionProps {
  title: string
  children: ReactNode
  defaultOpen?: boolean
}
export function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 8, marginBottom: 7, overflow: 'hidden' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          width: '100%', padding: '.85rem 1rem', background: open ? 'var(--purple-50)' : '#fff',
          border: 'none', fontSize: 13, fontWeight: 500, color: 'var(--text)',
          cursor: 'pointer', textAlign: 'left',
        }}
      >
        {title}
        <span style={{ fontSize: 9, color: 'var(--subtle)', transition: 'transform .2s', transform: open ? 'rotate(180deg)' : 'none' }}>▼</span>
      </button>
      {open && (
        <div style={{ padding: '.75rem 1rem 1rem', fontSize: 13, color: 'var(--muted)', lineHeight: 1.75, borderTop: '1px solid var(--border)' }}>
          {children}
        </div>
      )}
    </div>
  )
}

// ─── Timeline ─────────────────────────────────────────────────────────────────

export function Timeline({ items }: { items: TimelineItem[] }) {
  const { t } = useLang()
  return (
    <div style={{ position: 'relative', paddingLeft: '1.75rem' }}>
      <div style={{ position: 'absolute', left: 6, top: 4, bottom: 4, width: 1, background: 'var(--border)' }} />
      {items.map((item, i) => (
        <div key={i} style={{ position: 'relative', marginBottom: '1.1rem' }}>
          <div style={{
            position: 'absolute', left: '-1.75rem', top: 3,
            width: 13, height: 13, borderRadius: '50%',
            background: 'var(--purple-100)', border: '2px solid var(--purple-400)',
          }} />
          <div style={{ fontSize: 10, color: 'var(--purple-600)', fontWeight: 600, marginBottom: 2, letterSpacing: '.05em' }}>
            {item.time}
          </div>
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{t(item.title)}</div>
          <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.65, marginTop: 2 }}>{t(item.text)}</div>
        </div>
      ))}
    </div>
  )
}

// ─── StepCard ─────────────────────────────────────────────────────────────────

interface StepCardProps {
  num: string
  title: string
  text: string
  full?: boolean
}
export function StepCard({ num, title, text, full }: StepCardProps) {
  return (
    <div className="card" style={full ? { marginBottom: 10 } : {}}>
      <div className="serif" style={{ fontSize: 26, color: 'var(--purple-200)', marginBottom: 4 }}>{num}</div>
      <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.65 }}>{text}</div>
    </div>
  )
}

// ─── RichText — renders strings with \n and HTML tags ─────────────────────────

export function RichText({ html, style }: { html: string; style?: React.CSSProperties }) {
  return (
    <span
      style={style}
      dangerouslySetInnerHTML={{ __html: html.replace(/\n/g, '<br/>') }}
    />
  )
}

// ─── TagRow ───────────────────────────────────────────────────────────────────

export function TagRow({ tags, color }: { tags: string[]; color?: 'teal' | 'coral' | 'purple' }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, margin: '.5rem 0' }}>
      {tags.map(tag => (
        <span key={tag} className={`pill ${color || 'purple'}`}>{tag}</span>
      ))}
    </div>
  )
}

// ─── LoadingState ─────────────────────────────────────────────────────────────

export function LoadingState() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', flexDirection: 'column', gap: 12 }}>
      <div className="spinner" style={{ width: 24, height: 24 }} />
      <p style={{ fontSize: 13, color: 'var(--muted)' }}>Loading…</p>
    </div>
  )
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <p style={{ fontSize: 13, color: 'var(--coral-600)' }}>Error: {message}</p>
    </div>
  )
}
