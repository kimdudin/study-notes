import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useNote } from '../hooks/useNotes'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import Button from '../components/Button'
import { Loading, ErrorState, EmptyState } from '../components/Status'

export default function NoteDetail() {
  const { id } = useParams()
  const { data: note, loading, error, retry } = useNote(id)
  const [deleting, setDeleting] = useState(false)
  const [failure, setFailure] = useState('')
  const navigate = useNavigate()
  const { user } = useAuth()
  if (loading) return <Loading />
  if (error) return <ErrorState message={error.message} onRetry={retry} />
  if (!note) return <EmptyState message="노트를 찾을 수 없어요" />

  async function remove() {
    if (!window.confirm('이 노트를 삭제할까요?')) return
    setDeleting(true)
    setFailure('')
    const { error } = await supabase.from('notes').delete().eq('id', id).select().single()
    if (error) {
      setFailure(`삭제하지 못했어요: ${error.message}`)
      setDeleting(false)
    } else navigate('/notes', { state: { notice: '삭제했어요' } })
  }

  return (
    <article>
      {failure && <ErrorState message={failure} />}
      <h1>{note.title}</h1>
      <p>{note.category} / <mark>{note.status}</mark></p>
      <p className="content">{note.content}</p>
      {user && note.user_id === user.id ? (
        <>
          <Link to={`/notes/${id}/edit`}>수정</Link>{' '}
          <Button variant="danger" onClick={remove} disabled={deleting}>{deleting ? '삭제 중…' : '삭제'}</Button>
        </>
      ) : <small>작성자만 수정·삭제할 수 있어요</small>}
    </article>
  )
}
