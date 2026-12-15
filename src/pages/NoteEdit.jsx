import { useNavigate, useParams } from 'react-router-dom'
import NoteForm from '../components/NoteForm'
import { useNote } from '../hooks/useNotes'
import { supabase } from '../lib/supabase'
import { Loading, ErrorState, EmptyState } from '../components/Status'

export default function NoteEdit() {
  const { id } = useParams()
  const { data, loading, error, retry } = useNote(id)
  const navigate = useNavigate()
  if (loading) return <Loading />
  if (error) return <ErrorState message={error.message} onRetry={retry} />
  if (!data) return <EmptyState message="노트를 찾을 수 없어요" />

  async function update(form) {
    const { error } = await supabase.from('notes').update(form).eq('id', id).select().single()
    if (!error) navigate(`/notes/${id}`, { state: { notice: '수정했어요' } })
    return { error }
  }
  return <><h1>노트 수정</h1><NoteForm key={id} initial={data} submitLabel="수정 저장" onSubmit={update} /></>
}
