import { useNavigate, useLocation } from 'react-router-dom'
import { useLang } from '../i18n/useLang'
import type { Content, Lang } from '../types/content'

interface SidebarProps {
  content: Content
}

const langFlags: Record<Lang, string> = { it: '🇮🇹 IT', en: '🇬🇧 EN', es: '🇪🇸 ES' }
const langs: Lang[] = ['it', 'en', 'es']

const routes = [
  'filosofia', 'struttura', 'biomeccanica',
  'sequenziazione', 'classi', 'online', 'feedback',
] as const

export function Sidebar({ content }: SidebarProps) {
  const { lang, setLang, t } = useLang()
  const navigate = useNavigate()
  const location = useLocation()

  const currentSection = location.pathname.replace('/', '') || 'filosofia'

  return (
    <aside style={{
      width: 230, minWidth: 230, background: '#fff',
      borderRight: '1px solid var(--border)', padding: 0,
      position: 'sticky', top: 0, height: '100vh',
      overflowY: 'auto', display: 'flex', flexDirection: 'column',
    }}>
      {/* Logo */}
      <div style={{ padding: '1.5rem 1.25rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontSize: 10, letterSpacing: '.2em', color: 'var(--subtle)', textTransform: 'uppercase', fontWeight: 500 }}>
          e l e v a &nbsp; t u
        </div>
        <div className="serif" style={{ fontSize: 20, color: 'var(--text)', marginTop: 2, lineHeight: 1.2 }}>
          Yoga 1:1
        </div>
        <div style={{ fontSize: 11, color: '#c4bfba', marginTop: 1 }}>
          {content.meta.author}
        </div>
      </div>

      {/* Lang switcher */}
      <div style={{ display: 'flex', gap: 4, padding: '.75rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
        {langs.map(l => (
          <button
            key={l}
            onClick={() => setLang(l)}
            style={{
              flex: 1, padding: '5px 0', borderRadius: 6, fontSize: 11,
              fontWeight: lang === l ? 600 : 500, cursor: 'pointer',
              border: `1px solid ${lang === l ? 'var(--purple-200)' : 'var(--border)'}`,
              color: lang === l ? 'var(--purple-800)' : 'var(--muted)',
              background: lang === l ? 'var(--purple-100)' : '#fff',
              transition: 'all .15s',
            }}
          >
            {langFlags[l]}
          </button>
        ))}
      </div>

      {/* Nav label */}
      <div style={{ fontSize: 9, letterSpacing: '.15em', textTransform: 'uppercase', color: '#c4bfba', fontWeight: 600, padding: '.75rem 1.25rem .25rem' }}>
        {lang === 'it' ? 'Guida' : lang === 'en' ? 'Guide' : 'Guía'}
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1 }}>
        {routes.map(route => {
          const section = content.sections[route]
          const isActive = currentSection === route
          return (
            <button
              key={route}
              onClick={() => navigate(`/${route}`)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                width: '100%', padding: '7px 1.25rem', border: 'none',
                background: isActive ? 'var(--purple-50)' : 'transparent',
                borderLeft: `2px solid ${isActive ? 'var(--purple-600)' : 'transparent'}`,
                fontSize: 12.5, fontWeight: isActive ? 500 : 400,
                color: isActive ? 'var(--purple-600)' : 'var(--muted)',
                cursor: 'pointer', textAlign: 'left', transition: 'all .15s',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--stone)' }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent' }}
            >
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'currentColor', opacity: isActive ? 1 : .4, flexShrink: 0 }} />
              {t(section.nav)}
            </button>
          )
        })}
      </nav>

      {/* Builder link */}
      <button
        onClick={() => navigate('/builder')}
        style={{
          margin: 'auto 1.25rem 1.25rem',
          padding: '10px 14px', background: 'var(--text)', color: '#fff',
          borderRadius: 10, fontSize: 11, fontWeight: 500, border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          cursor: 'pointer', transition: 'opacity .15s',
        }}
        onMouseEnter={e => (e.currentTarget.style.opacity = '.85')}
        onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
      >
        <div>
          <div style={{ fontSize: 10, opacity: .6, marginBottom: 1 }}>
            {lang === 'it' ? 'Apri' : lang === 'en' ? 'Open' : 'Abrir'}
          </div>
          <div style={{ fontWeight: 600, fontSize: 12 }}>Sequence Builder</div>
        </div>
        <span style={{ fontSize: 14 }}>→</span>
      </button>
    </aside>
  )
}
