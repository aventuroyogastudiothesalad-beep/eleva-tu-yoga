import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { AccessGate } from './components/AccessGate'
import {
  FilosofiaPage, StrutturaPage, BiomeccanicaPage,
  SequenziazioneePage, ClassiPage, OnlinePage, FeedbackPage,
} from './pages/GuidaPages'
import { BuilderPage } from './pages/BuilderPage'
import { useContent } from './hooks/useContent'
import { LoadingState, ErrorState } from './components/UI'
import './styles/globals.css'

// ─── Guide layout (with sidebar) ─────────────────────────────────────────────

function GuideLayout() {
  const state = useContent()
  if (state.status === 'loading') return <LoadingState />
  if (state.status === 'error') return <ErrorState message={state.message} />

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar content={state.data} />
      <main style={{ flex: 1, overflowY: 'auto', padding: '2.5rem 3rem',  }}>
        <Routes>
          <Route path="/" element={<Navigate to="/filosofia" replace />} />
          <Route path="/filosofia"     element={<FilosofiaPage />} />
          <Route path="/struttura"     element={<StrutturaPage />} />
          <Route path="/biomeccanica"  element={<BiomeccanicaPage />} />
          <Route path="/sequenziazione" element={<SequenziazioneePage />} />
          <Route path="/classi"        element={<ClassiPage />} />
          <Route path="/online"        element={<OnlinePage />} />
          <Route path="/feedback"      element={<FeedbackPage />} />
        </Routes>
      </main>
    </div>
  )
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <AccessGate>
      <HashRouter>
        <Routes>
          <Route path="/builder" element={<BuilderPage />} />
          <Route path="/*" element={<GuideLayout />} />
        </Routes>
      </HashRouter>
    </AccessGate>
  )
}
