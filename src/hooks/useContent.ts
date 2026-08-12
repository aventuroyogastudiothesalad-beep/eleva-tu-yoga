import { useState, useEffect } from 'react'
import type { Content } from '../types/content'

type State =
  | { status: 'loading' }
  | { status: 'ready'; data: Content }
  | { status: 'error'; message: string }

let _cache: Content | null = null

export function useContent() {
  const [state, setState] = useState<State>(
    _cache ? { status: 'ready', data: _cache } : { status: 'loading' }
  )

  useEffect(() => {
    if (_cache) return
    fetch(`${import.meta.env.BASE_URL}content.json`)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((data: Content) => {
        _cache = data
        setState({ status: 'ready', data })
      })
      .catch(err => setState({ status: 'error', message: String(err) }))
  }, [])

  return state
}
