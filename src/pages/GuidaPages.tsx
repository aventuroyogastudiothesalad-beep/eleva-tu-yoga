import { useState } from 'react'
import { useLang } from '../i18n/useLang'
import { useContent } from '../hooks/useContent'
import { EditModal } from '../components/EditModal'
import {
  PageHeader, SectionTitle, Accordion, Timeline,
  StepCard, RichText, TagRow, LoadingState, ErrorState,
} from '../components/UI'
import type { I18n, YogaClass } from '../types/content'

// ─── Shared edit hook ─────────────────────────────────────────────────────────

function useEditor() {
  const [modal, setModal] = useState<{ key: string; text: string; label: string } | null>(null)
  const { lang } = useLang()

  const open = (key: string, text: string, label: string) =>
    setModal({ key, text, label })
  const close = () => setModal(null)

  return { modal, open, close, lang }
}

// ─── Filosofia ────────────────────────────────────────────────────────────────

export function FilosofiaPage() {
  const state = useContent()
  const { t, lang } = useLang()
  const [overrides, setOverrides] = useState<Record<string, I18n>>({})
  const { modal, open, close } = useEditor()

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') return <ErrorState message={state.message} />

  const s = state.data.sections.filosofia

  const get = (key: string, base: I18n): string =>
    t(overrides[key] ?? base)

  const save = (key: string) => (translations: I18n) => {
    setOverrides(prev => ({ ...prev, [key]: translations }))
    close()
  }

  return (
    <div>
      <PageHeader tag={s.tag} title={s.title} description={s.description} />

      <div className="quote edit-trigger" style={{ position: 'relative' }}>
        <button className="edit-btn" onClick={() => open('quote', get('quote', s.quote), 'Quote')}>✏ Modifica</button>
        "{get('quote', s.quote)}"
      </div>

      <SectionTitle>
        {lang === 'it' ? 'Le quattro domande fondamentali' : lang === 'en' ? 'The four fundamental questions' : 'Las cuatro preguntas fundamentales'}
      </SectionTitle>

      {s.questions.map(q => (
        <Accordion key={q.id} title={get(`q-${q.id}-question`, q.question)}>
          <div className="edit-trigger" style={{ position: 'relative' }}>
            <button className="edit-btn" onClick={() => open(`q-${q.id}`, get(`q-${q.id}`, q.answer), t(q.question))}>✏</button>
            <RichText html={get(`q-${q.id}`, q.answer)} />
          </div>
        </Accordion>
      ))}

      <div className="divider" />

      <SectionTitle>
        {lang === 'it' ? 'Prima classe — approccio' : lang === 'en' ? 'First class — approach' : 'Primera clase — enfoque'}
      </SectionTitle>

      <div className="infobox edit-trigger" style={{ position: 'relative' }}>
        <button className="edit-btn" onClick={() => open('first-class', get('first-class', s.first_class_box), 'Infobox')}>✏ Modifica</button>
        <RichText html={get('first-class', s.first_class_box)} />
      </div>

      {modal && (
        <EditModal
          isOpen
          label={modal.label}
          initialText={modal.text}
          sourceLang={lang}
          onSave={save(modal.key)}
          onClose={close}
        />
      )}
    </div>
  )
}

// ─── Struttura ────────────────────────────────────────────────────────────────

export function StrutturaPage() {
  const state = useContent()
  const { t, lang } = useLang()

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') return <ErrorState message={state.message} />

  const s = state.data.sections.struttura
  const colorMap = { purple: 'var(--purple-600)', teal: 'var(--teal-600)', coral: 'var(--coral-600)' }

  return (
    <div>
      <PageHeader tag={s.tag} title={s.title} description={s.description} />

      <SectionTitle>{lang === 'it' ? 'Le tre regole' : lang === 'en' ? 'Three core rules' : 'Las tres reglas'}</SectionTitle>

      <div className="two-col" style={{ marginBottom: '1rem' }}>
        {s.rules.slice(0, 2).map(r => (
          <div key={r.id} className="card">
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: colorMap[r.color], marginBottom: 5 }}>{t(r.label)}</div>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 5 }}>{t(r.title)}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{t(r.text)}</div>
          </div>
        ))}
      </div>
      {s.rules.slice(2).map(r => (
        <div key={r.id} className="card" style={{ marginBottom: '1rem' }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: colorMap[r.color], marginBottom: 5 }}>{t(r.label)}</div>
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 5 }}>{t(r.title)}</div>
          <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{t(r.text)}</div>
        </div>
      ))}

      <SectionTitle>{lang === 'it' ? 'Sequenza temporale' : lang === 'en' ? 'Class timeline' : 'Línea de tiempo'}</SectionTitle>
      <Timeline items={s.timeline} />

      <div className="divider" />

      {s.pose_categories.map(cat => (
        <div key={cat.id}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>{t(cat.label)}</div>
          <TagRow tags={cat.poses} color={cat.color} />
          <div style={{ marginBottom: 12 }} />
        </div>
      ))}
    </div>
  )
}

// ─── Biomeccanica ─────────────────────────────────────────────────────────────

export function BiomeccanicaPage() {
  const state = useContent()
  const { t } = useLang()

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') return <ErrorState message={state.message} />

  const s = state.data.sections.biomeccanica

  return (
    <div>
      <PageHeader tag={s.tag} title={s.title} description={s.description} />
      {s.accordion.map(item => (
        <Accordion key={item.id} title={t(item.title)}>
          <RichText html={t(item.body)} />
        </Accordion>
      ))}
      <div className="infobox" style={{ marginTop: '1rem' }}>
        <RichText html={t(s.note)} />
      </div>
    </div>
  )
}

// ─── Sequenziazione ───────────────────────────────────────────────────────────

export function SequenziazioneePage() {
  const state = useContent()
  const { t, lang } = useLang()

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') return <ErrorState message={state.message} />

  const s = state.data.sections.sequenziazione

  return (
    <div>
      <PageHeader tag={s.tag} title={s.title} description={s.description} />

      <SectionTitle>{lang === 'it' ? 'Elementi chiave' : lang === 'en' ? 'Key elements' : 'Elementos clave'}</SectionTitle>
      <div className="two-col" style={{ marginBottom: '1rem' }}>
        {s.key_elements.map((el, i) => (
          <div key={i} className="card">
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 5 }}>{t(el.title)}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{t(el.text)}</div>
          </div>
        ))}
      </div>

      <SectionTitle>
        {lang === 'it' ? '5 passi per sequenziare una postura picco' : lang === 'en' ? '5 steps to sequence a peak pose' : '5 pasos para secuenciar una postura pico'}
      </SectionTitle>
      <div className="two-col">
        {s.steps.slice(0, 4).map(step => (
          <StepCard key={step.num} num={step.num} title={t(step.title)} text={t(step.text)} />
        ))}
      </div>
      {s.steps.slice(4).map(step => (
        <StepCard key={step.num} num={step.num} title={t(step.title)} text={t(step.text)} full />
      ))}

      <div className="divider" />

      <SectionTitle>
        {lang === 'it' ? 'Famiglie di posture' : lang === 'en' ? 'Pose families' : 'Familias de posturas'}
      </SectionTitle>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr>
              {['Famiglia', 'Picco', 'Preparazione', 'Contropostura'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: 8, color: 'var(--muted)', fontWeight: 500, fontSize: 11, borderBottom: '1px solid var(--border)', textTransform: 'uppercase', letterSpacing: '.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.pose_families.map((pf, i) => (
              <tr key={i}>
                <td style={{ padding: 8, fontWeight: 500, borderBottom: '1px solid #f4f1ee' }}>{t(pf.family)}</td>
                <td style={{ padding: 8, color: 'var(--muted)', borderBottom: '1px solid #f4f1ee' }}>{pf.peak}</td>
                <td style={{ padding: 8, color: 'var(--muted)', borderBottom: '1px solid #f4f1ee' }}>{t(pf.prep)}</td>
                <td style={{ padding: 8, color: 'var(--muted)', borderBottom: '1px solid #f4f1ee' }}>{t(pf.counter)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ─── ClassCard ────────────────────────────────────────────────────────────────

function StandardClassCard({ yogaClass }: { yogaClass: YogaClass }) {
  const { t, lang } = useLang()
  return (
    <div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1rem' }}>
        <span className="badge badge-purple">{t(yogaClass.level)}</span>
        {yogaClass.peak_pose && <span className="badge badge-teal">{yogaClass.peak_pose}</span>}
      </div>
      <div className="infobox" style={{ marginBottom: '1rem' }}>
        <strong>{lang === 'it' ? 'Tema:' : lang === 'en' ? 'Theme:' : 'Tema:'}</strong> {t(yogaClass.theme.title)}
        {yogaClass.theme.sutra && <> — <em style={{ fontSize: 12 }}>{yogaClass.theme.sutra}</em></>}
        <br /><br />
        <em>"{t(yogaClass.theme.quote)}"</em>
      </div>
      <Timeline items={yogaClass.phases ?? []} />
    </div>
  )
}

function FrameworkClassCard({ yogaClass }: { yogaClass: YogaClass }) {
  const { t, lang } = useLang()
  return (
    <div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1rem' }}>
        <span className="badge badge-coral">{t(yogaClass.level)}</span>
        {yogaClass.duration && <span className="badge" style={{ background: 'var(--amber-50)', color: 'var(--amber-600)' }}>⏱ {yogaClass.duration}</span>}
        <span className="badge" style={{ background: 'var(--stone)', color: 'var(--muted)', border: '1px solid var(--border)' }}>framework</span>
      </div>

      <div className="quote" style={{ marginBottom: '1rem' }}>
        "{t(yogaClass.theme.quote)}"
      </div>

      {yogaClass.principles && (
        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--muted)', marginBottom: 8 }}>
            {lang === 'it' ? 'Principi guida' : lang === 'en' ? 'Guiding principles' : 'Principios guía'}
          </div>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {yogaClass.principles.map((p, i) => (
              <li key={i} style={{ display: 'flex', gap: 8, fontSize: 13, color: 'var(--muted)', padding: '4px 0', lineHeight: 1.65 }}>
                <span style={{ color: 'var(--purple-400)', flexShrink: 0, fontSize: 10, marginTop: 3 }}>✦</span>
                {t(p)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {yogaClass.blocks?.map(block => (
        <div key={block.id} className="card" style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: '.75rem' }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--purple-100)', color: 'var(--purple-800)', fontSize: 10, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {block.part}
            </div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{t(block.title)}</div>
          </div>
          <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.7, marginBottom: '.75rem' }}>
            {t(block.goal)}
          </div>
          {block.example && (
            <div style={{ fontSize: 12, fontStyle: 'italic', color: 'var(--purple-600)', marginBottom: '.75rem' }}>
              {t(block.example)}
            </div>
          )}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {block.options.map((opt, i) => (
              <span key={i} className="pill" style={{ fontSize: 11 }}>{t(opt)}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// ─── Classi ───────────────────────────────────────────────────────────────────

export function ClassiPage() {
  const state = useContent()
  const { t, lang } = useLang()
  const [activeId, setActiveId] = useState('c1')

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') return <ErrorState message={state.message} />

  const s = state.data.sections.classi
  const active = s.list.find(c => c.id === activeId)!

  const tabLabel = (c: YogaClass, i: number) => {
    const num = i + 1
    if (lang === 'it') return `Classe ${num}`
    if (lang === 'en') return `Class ${num}`
    return `Clase ${num}`
  }

  return (
    <div>
      <PageHeader tag={s.tag} title={s.title} description={s.description} />

      <div style={{ display: 'flex', gap: 5, marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {s.list.map((c, i) => (
          <button
            key={c.id}
            onClick={() => setActiveId(c.id)}
            style={{
              padding: '5px 14px', borderRadius: 20, fontSize: 11, cursor: 'pointer',
              border: `1px solid ${activeId === c.id ? 'var(--purple-200)' : 'var(--border)'}`,
              background: activeId === c.id ? 'var(--purple-100)' : '#fff',
              color: activeId === c.id ? 'var(--purple-800)' : 'var(--muted)',
              fontWeight: activeId === c.id ? 600 : 500,
              transition: 'all .15s',
            }}
          >
            {tabLabel(c, i)}
          </button>
        ))}
      </div>

      {active.type === 'framework'
        ? <FrameworkClassCard yogaClass={active} />
        : <StandardClassCard yogaClass={active} />
      }
    </div>
  )
}

// ─── Online ───────────────────────────────────────────────────────────────────

export function OnlinePage() {
  const state = useContent()
  const { t, lang } = useLang()

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') return <ErrorState message={state.message} />

  const s = state.data.sections.online

  return (
    <div>
      <PageHeader tag={s.tag} title={s.title} description={s.description} />
      <div className="two-col" style={{ marginBottom: '1.25rem' }}>
        {s.adjustments.map((a, i) => (
          <div key={i} className="card">
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 5 }}>{t(a.title)}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{t(a.text)}</div>
          </div>
        ))}
      </div>
      <SectionTitle>{lang === 'it' ? 'Checklist tecnica' : lang === 'en' ? 'Technical checklist' : 'Checklist técnica'}</SectionTitle>
      {s.checklist.map(item => (
        <Accordion key={item.id} title={t(item.title)}>
          <RichText html={t(item.body)} />
        </Accordion>
      ))}
    </div>
  )
}

// ─── Feedback ─────────────────────────────────────────────────────────────────

export function FeedbackPage() {
  const state = useContent()
  const { t, lang } = useLang()

  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') return <ErrorState message={state.message} />

  const s = state.data.sections.feedback

  return (
    <div>
      <PageHeader tag={s.tag} title={s.title} description={s.description} />
      {s.items.map(item => (
        <Accordion key={item.id} title={t(item.title)}>
          <RichText html={t(item.body)} />
        </Accordion>
      ))}
      <div className="divider" />
      <SectionTitle>
        {lang === 'it' ? 'Ordine delle indicazioni Vinyasa' : lang === 'en' ? 'Vinyasa cue order' : 'Orden de indicaciones Vinyasa'}
      </SectionTitle>
      <div className="infobox">
        <RichText html={t(s.cue_order_box)} />
      </div>
    </div>
  )
}
