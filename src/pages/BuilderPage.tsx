import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLang } from '../i18n/useLang'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Block {
  id: string
  title: string
  min: number
  text: string
  showCounter: boolean
  counter: string
}

interface Meta {
  espiritual: string
  type: 'peak' | 'family'
  target: string
  apertura: string
  stabilita: string
  patterns: string
  counter: string
  pillsApertura: string[]
  pillsStabilita: string[]
}

// ─── Defaults ─────────────────────────────────────────────────────────────────

const defaultBlocks: Block[] = [
  { id: '1', title: 'Initial Centering', min: 5, text: '', showCounter: false, counter: '' },
  { id: '2', title: 'Pranayama', min: 5, text: '', showCounter: false, counter: '' },
  { id: '3', title: 'Warm up / Spinal Movements', min: 8, text: '', showCounter: false, counter: '' },
  { id: '4', title: 'Surya Namaskar A + B', min: 12, text: '', showCounter: false, counter: '' },
  { id: '5', title: 'Standing Poses', min: 10, text: '', showCounter: false, counter: '' },
  { id: '6', title: 'Peak Pose', min: 10, text: '', showCounter: true, counter: '' },
  { id: '7', title: 'Counter-poses', min: 5, text: '', showCounter: false, counter: '' },
  { id: '8', title: 'Cool Down', min: 5, text: '', showCounter: true, counter: '' },
  { id: '9', title: 'Savasana', min: 5, text: '', showCounter: false, counter: '' },
]

const defaultMeta: Meta = {
  espiritual: '', type: 'peak', target: '',
  apertura: '', stabilita: '', patterns: '', counter: '',
  pillsApertura: [], pillsStabilita: [],
}

const PILLS_APERTURA = ['Isquios', 'Hombros', 'Caderas', 'Psoas']
const PILLS_STABILITA = ['Core', 'Glutei', 'Scapole']

// ─── AutoResize textarea ──────────────────────────────────────────────────────

function AutoTextarea({ value, onChange, placeholder, rows = 3 }: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  rows?: number
}) {
  const ref = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    if (ref.current) {
      ref.current.style.height = 'auto'
      ref.current.style.height = ref.current.scrollHeight + 'px'
    }
  }, [value])
  return (
    <textarea
      ref={ref}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      style={{
        width: '100%', border: '1px solid var(--border)', borderRadius: 6,
        padding: '6px 8px', fontSize: 12, fontFamily: 'var(--font-sans)',
        lineHeight: 1.7, resize: 'none', outline: 'none', color: 'var(--text)',
        background: '#fff', minHeight: 36, overflow: 'hidden',
      }}
    />
  )
}

// ─── BlockCard ────────────────────────────────────────────────────────────────

function BlockCard({ block, index, total, onChange, onRemove, onMove }: {
  block: Block
  index: number
  total: number
  onChange: (b: Block) => void
  onRemove: () => void
  onMove: (dir: 'up' | 'down') => void
}) {
  const up = (field: Partial<Block>) => onChange({ ...block, ...field })

  return (
    <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 14, padding: '1.1rem 1.1rem .85rem', position: 'relative', transition: 'box-shadow .2s', marginBottom: 8 }}>
      {/* Remove */}
      <button onClick={onRemove} style={{ position: 'absolute', top: -8, right: -8, width: 22, height: 22, background: '#fff', border: '1px solid var(--border)', borderRadius: '50%', fontSize: 12, color: 'var(--subtle)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 4px rgba(0,0,0,.08)' }}>×</button>

      <div className="builder-block-top" style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: '.75rem' }}>
        {/* Drag / move */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, paddingTop: 2 }}>
          <button onClick={() => onMove('up')} disabled={index === 0} style={{ background: 'none', border: 'none', color: index === 0 ? 'var(--border)' : 'var(--subtle)', cursor: index === 0 ? 'default' : 'pointer', lineHeight: 1, fontSize: 10 }}>▲</button>
          <button onClick={() => onMove('down')} disabled={index === total - 1} style={{ background: 'none', border: 'none', color: index === total - 1 ? 'var(--border)' : 'var(--subtle)', cursor: index === total - 1 ? 'default' : 'pointer', lineHeight: 1, fontSize: 10 }}>▼</button>
        </div>
        {/* Title */}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--purple-400)', marginBottom: 3 }}>
            #{String(index + 1).padStart(2, '0')} Phase
          </div>
          <input
            type="text"
            value={block.title}
            onChange={e => up({ title: e.target.value })}
            style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', border: 'none', padding: 0, background: 'transparent', width: '100%', outline: 'none', fontFamily: 'var(--font-sans)' }}
          />
        </div>
        {/* Time */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
          <input
            type="number"
            value={block.min}
            min={1} max={60}
            onChange={e => up({ min: parseInt(e.target.value) || 0 })}
            style={{ width: 44, textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--purple-600)', background: 'var(--purple-50)', border: '1px solid var(--purple-200)', borderRadius: 6, padding: '4px 6px', outline: 'none', fontFamily: 'var(--font-sans)' }}
          />
          <span style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 500 }}>min</span>
        </div>
      </div>

      <AutoTextarea
        value={block.text}
        onChange={v => up({ text: v })}
        placeholder="— Asanas, indicazioni, note..."
        rows={2}
      />

      {block.showCounter ? (
        <div style={{ marginTop: '.75rem', background: 'var(--amber-50)', border: '1px solid var(--amber-200)', borderRadius: 8, padding: '.75rem' }}>
          <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--amber-600)', marginBottom: 4 }}>Contropostura</div>
          <input
            type="text"
            value={block.counter}
            onChange={e => up({ counter: e.target.value })}
            placeholder="Quale postura rilassa la tensione?"
            style={{ width: '100%', border: 'none', background: 'transparent', fontSize: 12, fontStyle: 'italic', color: 'var(--text)', outline: 'none', fontFamily: 'var(--font-sans)' }}
          />
          <button onClick={() => up({ showCounter: false, counter: '' })} style={{ fontSize: 10, color: 'var(--subtle)', background: 'none', border: 'none', cursor: 'pointer', marginTop: 4, float: 'right' }}>rimuovi</button>
        </div>
      ) : (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '.5rem' }}>
          <button onClick={() => up({ showCounter: true })} style={{ fontSize: 10, fontWeight: 500, color: 'var(--muted)', background: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '3px 10px', cursor: 'pointer' }}>
            + Contropostura
          </button>
        </div>
      )}
    </div>
  )
}

// ─── Builder Page ─────────────────────────────────────────────────────────────

export function BuilderPage() {
  const navigate = useNavigate()
  const { lang } = useLang()

  const [blocks, setBlocks] = useState<Block[]>(() => {
    try {
      const s = localStorage.getItem('yoga_builder_blocks')
      return s ? JSON.parse(s) : defaultBlocks
    } catch { return defaultBlocks }
  })

  const [meta, setMeta] = useState<Meta>(() => {
    try {
      const s = localStorage.getItem('yoga_builder_meta')
      return s ? JSON.parse(s) : defaultMeta
    } catch { return defaultMeta }
  })

  const [library, setLibrary] = useState<Record<string, { blocks: Block[]; meta: Meta; date: string }>>(() => {
    try {
      const s = localStorage.getItem('yoga_builder_library')
      return s ? JSON.parse(s) : {}
    } catch { return {} }
  })

  const [saveName, setSaveName] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Auto-save
  useEffect(() => {
    localStorage.setItem('yoga_builder_blocks', JSON.stringify(blocks))
  }, [blocks])
  useEffect(() => {
    localStorage.setItem('yoga_builder_meta', JSON.stringify(meta))
  }, [meta])

  const total = blocks.reduce((a, b) => a + (b.min || 0), 0)
  const pct = Math.min((total / 60) * 100, 100)
  const barColor = total >= 60 ? 'var(--teal-600)' : total > 45 ? 'var(--purple-600)' : total > 30 ? 'var(--purple-400)' : 'var(--purple-200)'

  const updateBlock = (id: string, updated: Block) =>
    setBlocks(bs => bs.map(b => b.id === id ? updated : b))

  const removeBlock = (id: string) =>
    setBlocks(bs => bs.filter(b => b.id !== id))

  const moveBlock = (index: number, dir: 'up' | 'down') => {
    setBlocks(bs => {
      const arr = [...bs]
      const target = dir === 'up' ? index - 1 : index + 1
      ;[arr[index], arr[target]] = [arr[target], arr[index]]
      return arr
    })
  }

  const addBlock = () => {
    const id = Date.now().toString()
    setBlocks(bs => [...bs, { id, title: 'Custom Phase', min: 5, text: '', showCounter: false, counter: '' }])
  }

  const reset = () => {
    if (!confirm('Pulire la sessione corrente?')) return
    setBlocks(JSON.parse(JSON.stringify(defaultBlocks)))
    setMeta(defaultMeta)
  }

  const saveToLibrary = () => {
    if (!saveName.trim()) return alert('Dai un nome alla sessione')
    const lib = { ...library, [saveName]: { blocks: JSON.parse(JSON.stringify(blocks)), meta, date: new Date().toLocaleDateString() } }
    setLibrary(lib)
    localStorage.setItem('yoga_builder_library', JSON.stringify(lib))
    setSaveName('')
  }

  const loadClass = (name: string) => {
    const data = library[name]
    if (!data) return
    setBlocks(data.blocks)
    setMeta(data.meta)
  }

  const deleteClass = (name: string) => {
    if (!confirm(`Eliminare "${name}"?`)) return
    const lib = { ...library }
    delete lib[name]
    setLibrary(lib)
    localStorage.setItem('yoga_builder_library', JSON.stringify(lib))
  }

  const togglePill = (group: 'pillsApertura' | 'pillsStabilita', pill: string) => {
    setMeta(m => {
      const arr = m[group].includes(pill) ? m[group].filter(p => p !== pill) : [...m[group], pill]
      return { ...m, [group]: arr }
    })
  }

  const updateMeta = (field: keyof Meta, value: string) =>
    setMeta(m => ({ ...m, [field]: value }))

  const backLabel = lang === 'it' ? '← Guida' : lang === 'en' ? '← Guide' : '← Guía'
  const totalLabel = lang === 'it' ? 'Tempo totale' : lang === 'en' ? 'Total time' : 'Tiempo total'

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--stone)' }}>

      {/* ── Sidebar overlay (mobile) ────────────────────────────────────── */}
      <div className={`builder-overlay${sidebarOpen ? ' open' : ''}`} onClick={() => setSidebarOpen(false)} />

      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <aside className={`builder-sidebar${sidebarOpen ? ' open' : ''}`} style={{ width: 260, minWidth: 260, background: '#fff', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh', overflowY: 'auto' }}>

        {/* Head */}
        <div style={{ padding: '1.25rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <button onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}>
              {backLabel}
            </button>
            <button className="builder-close" onClick={() => setSidebarOpen(false)} style={{ width: 26, height: 26, borderRadius: '50%', border: '1px solid var(--border)', background: '#fff', color: 'var(--muted)', fontSize: 14, alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>×</button>
          </div>
          <div style={{ fontSize: 10, letterSpacing: '.2em', color: 'var(--subtle)', textTransform: 'uppercase', fontWeight: 500 }}>e l e v a &nbsp; t u</div>
          <div className="serif" style={{ fontSize: 18, marginTop: 2 }}>Sequence Builder</div>
        </div>

        {/* Progress */}
        <div style={{ padding: '.85rem 1.25rem', background: 'var(--stone)', margin: '0 0 0 0', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.5rem' }}>
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>{totalLabel}</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--purple-600)' }}>{total} / 60 min</span>
          </div>
          <div style={{ height: 5, background: 'var(--border)', borderRadius: 20, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${pct}%`, background: barColor, borderRadius: 20, transition: 'width .5s, background .5s' }} />
          </div>
        </div>

        {/* Library */}
        <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 9, letterSpacing: '.15em', textTransform: 'uppercase', color: '#c4bfba', fontWeight: 600, marginBottom: '.75rem' }}>
            {lang === 'it' ? 'Le mie classi' : lang === 'en' ? 'My classes' : 'Mis clases'}
          </div>
          <div style={{ maxHeight: 130, overflowY: 'auto', marginBottom: '.75rem' }}>
            {Object.keys(library).length === 0 ? (
              <div style={{ fontSize: 11, color: '#c4bfba', textAlign: 'center', padding: '.5rem 0', fontStyle: 'italic' }}>—</div>
            ) : Object.keys(library).map(name => (
              <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 8px', borderRadius: 6, cursor: 'pointer', transition: 'background .15s', marginBottom: 3 }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--purple-50)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                <div onClick={() => loadClass(name)} style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{name}</div>
                  <div style={{ fontSize: 10, color: 'var(--subtle)' }}>{library[name].date}</div>
                </div>
                <button onClick={() => deleteClass(name)} style={{ fontSize: 11, color: '#c4bfba', background: 'none', border: 'none', cursor: 'pointer', padding: '2px 6px' }}>×</button>
              </div>
            ))}
          </div>
          <input type="text" value={saveName} onChange={e => setSaveName(e.target.value)} placeholder={lang === 'it' ? 'Nome sessione...' : lang === 'en' ? 'Session name...' : 'Nombre sesión...'} style={{ width: '100%', border: '1px solid var(--border)', borderRadius: 6, padding: '6px 8px', fontSize: 12, outline: 'none', fontFamily: 'var(--font-sans)', marginBottom: 6 }} />
          <button onClick={saveToLibrary} style={{ width: '100%', padding: '7px', background: 'var(--purple-600)', color: '#fff', border: 'none', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer', marginBottom: 5 }}>
            {lang === 'it' ? 'Salva' : lang === 'en' ? 'Save' : 'Guardar'}
          </button>
          <button onClick={reset} style={{ width: '100%', padding: '7px', background: '#fff', color: 'var(--muted)', border: '1px solid var(--border)', borderRadius: 6, fontSize: 11, fontWeight: 500, cursor: 'pointer' }}>
            {lang === 'it' ? 'Pulisci' : lang === 'en' ? 'Clear' : 'Limpiar'}
          </button>
        </div>

        {/* Methodology */}
        <div style={{ padding: '1rem 1.25rem', flex: 1, overflowY: 'auto' }}>
          <div style={{ fontSize: 9, letterSpacing: '.15em', textTransform: 'uppercase', color: '#c4bfba', fontWeight: 600, marginBottom: '.75rem' }}>
            {lang === 'it' ? 'Metodologia Lab' : lang === 'en' ? 'Lab Methodology' : 'Metodología Lab'}
          </div>

          {[
            { step: '0', label: lang === 'it' ? 'Enfoque Espiritual' : 'Spiritual Focus', field: 'espiritual' as keyof Meta, placeholder: 'Intenzione, mantra...' },
            { step: '2', label: lang === 'it' ? 'Apertura / Flessibilità' : 'Opening / Flexibility', field: 'apertura' as keyof Meta, placeholder: '?' },
            { step: '3', label: lang === 'it' ? 'Stabilità / Forza' : 'Stability / Strength', field: 'stabilita' as keyof Meta, placeholder: '?' },
            { step: '4', label: lang === 'it' ? 'Pattern movimento' : 'Movement patterns', field: 'patterns' as keyof Meta, placeholder: '?' },
            { step: '5', label: lang === 'it' ? 'Compensazione' : 'Counter-poses', field: 'counter' as keyof Meta, placeholder: '?' },
          ].map(({ step, label, field, placeholder }) => (
            <div key={step} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: '.85rem' }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: step === '0' ? 'var(--purple-800)' : 'var(--purple-100)', color: step === '0' ? '#fff' : 'var(--purple-800)', fontSize: 10, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>{step}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 4 }}>{label}</div>
                {field === 'apertura' && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 5 }}>
                    {PILLS_APERTURA.map(p => (
                      <button key={p} onClick={() => togglePill('pillsApertura', p)} style={{ fontSize: 10, padding: '3px 9px', borderRadius: 20, border: `1px solid ${meta.pillsApertura.includes(p) ? 'var(--purple-200)' : 'var(--border)'}`, background: meta.pillsApertura.includes(p) ? 'var(--purple-100)' : '#fff', color: meta.pillsApertura.includes(p) ? 'var(--purple-800)' : 'var(--muted)', cursor: 'pointer' }}>{p}</button>
                    ))}
                  </div>
                )}
                {field === 'stabilita' && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 5 }}>
                    {PILLS_STABILITA.map(p => (
                      <button key={p} onClick={() => togglePill('pillsStabilita', p)} style={{ fontSize: 10, padding: '3px 9px', borderRadius: 20, border: `1px solid ${meta.pillsStabilita.includes(p) ? 'var(--purple-200)' : 'var(--border)'}`, background: meta.pillsStabilita.includes(p) ? 'var(--purple-100)' : '#fff', color: meta.pillsStabilita.includes(p) ? 'var(--purple-800)' : 'var(--muted)', cursor: 'pointer' }}>{p}</button>
                    ))}
                  </div>
                )}
                <AutoTextarea value={String(meta[field])} onChange={v => updateMeta(field, v)} placeholder={placeholder} rows={2} />
              </div>
            </div>
          ))}

          {/* Step 1 — target */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: '.85rem' }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--purple-100)', color: 'var(--purple-800)', fontSize: 10, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>1</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 4 }}>
                {lang === 'it' ? 'Obiettivo principale' : 'Main goal'}
              </div>
              <select value={meta.type} onChange={e => updateMeta('type', e.target.value)} style={{ width: '100%', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 8px', fontSize: 12, marginBottom: 5, fontFamily: 'var(--font-sans)', outline: 'none' }}>
                <option value="peak">Peak Pose</option>
                <option value="family">{lang === 'it' ? 'Famiglia di Posturas' : 'Pose Family'}</option>
              </select>
              <input type="text" value={meta.target} onChange={e => updateMeta('target', e.target.value)} placeholder="Es: Bakasana" style={{ width: '100%', border: '1px solid var(--border)', borderRadius: 6, padding: '6px 8px', fontSize: 12, outline: 'none', fontFamily: 'var(--font-sans)' }} />
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main ────────────────────────────────────────────────────────── */}
      <main className="builder-main" style={{ flex: 1, padding: '2rem 2.5rem', overflowY: 'auto', minWidth: 0 }}>
        <div className="builder-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--border)', gap: 10, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <button className="builder-toggle" onClick={() => setSidebarOpen(true)} style={{ width: 32, height: 32, flexShrink: 0, borderRadius: 8, border: '1px solid var(--border)', background: '#fff', color: 'var(--muted)', fontSize: 15, alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>☰</button>
            <div style={{ minWidth: 0 }}>
              <div className="tag">{lang === 'it' ? 'Costruttore di sequenze' : lang === 'en' ? 'Sequence builder' : 'Constructor de secuencias'}</div>
              <h1 className="serif" style={{ fontSize: 24, fontWeight: 400 }}>
                {meta.target || (lang === 'it' ? 'Nuova sessione' : lang === 'en' ? 'New session' : 'Nueva sesión')}
              </h1>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => window.print()} style={{ padding: '8px 14px', background: '#fff', color: 'var(--muted)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
              {lang === 'it' ? 'Stampa' : lang === 'en' ? 'Print' : 'Imprimir'}
            </button>
          </div>
        </div>

        {/* Blocks */}
        {blocks.map((block, i) => (
          <BlockCard
            key={block.id}
            block={block}
            index={i}
            total={blocks.length}
            onChange={updated => updateBlock(block.id, updated)}
            onRemove={() => removeBlock(block.id)}
            onMove={dir => moveBlock(i, dir)}
          />
        ))}

        {/* Add block */}
        <button
          onClick={addBlock}
          style={{ width: '100%', border: '1.5px dashed var(--border)', borderRadius: 14, padding: '1rem', textAlign: 'center', cursor: 'pointer', color: 'var(--muted)', fontSize: 11, fontWeight: 500, background: 'transparent', marginBottom: '.85rem', transition: 'all .15s' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--purple-400)'; e.currentTarget.style.color = 'var(--purple-600)'; e.currentTarget.style.background = 'var(--purple-50)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.background = 'transparent' }}
        >
          + {lang === 'it' ? 'Aggiungi fase' : lang === 'en' ? 'Add phase' : 'Agregar fase'}
        </button>
      </main>
    </div>
  )
}
