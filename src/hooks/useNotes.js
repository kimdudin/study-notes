import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

function useQuery(query) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const [count, setCount] = useState(0)
  useEffect(() => {
    let active = true // 화면을 벗어난 뒤 도착한 응답은 무시
    setState({ data: null, loading: true, error: null })
    query().then(({ data, error }) => {
      if (active) setState({ data, error, loading: false })
    })
    return () => { active = false }
  }, [query, count])
  return { ...state, retry: () => setCount((c) => c + 1) }
}

export function useNotes() {
  return useQuery(useCallback(() =>
    supabase.from('notes').select('*').order('created_at', { ascending: false }), []))
}

export function useNote(id) {
  return useQuery(useCallback(() =>
    /^\d+$/.test(id)
      ? supabase.from('notes').select('*').eq('id', id).maybeSingle()
      : Promise.resolve({ data: null, error: null }), [id]))
}
