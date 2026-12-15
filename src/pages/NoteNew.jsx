import { useNavigate } from 'react-router-dom'
import NoteForm from '../components/NoteForm'
import { supabase } from '../lib/supabase'

export default function NoteNew() {
  const navigate = useNavigate()
  async function create(form) {
    const { data, error } = await supabase.from('notes').insert(form).select().single()
    if (!error) navigate(`/notes/${data.id}`, { state: { notice: '등록했어요' } })
    return { error }
  }
  return <><h1>새 노트</h1><NoteForm submitLabel="등록" onSubmit={create} /></>
}
