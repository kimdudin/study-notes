
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useNote } from '../hooks/useNotes'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import Button from '../components/Button'
import { Loading, ErrorState, EmptyState } from '../components/Status'
import './NoteDetail.css'

const pad = (n) => String(n).padStart(3, '0')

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

    const { error } = await supabase
      .from('notes')
      .delete()
      .eq('id', id)
      .select()
      .single()

    if (error) {
      setFailure(`삭제하지 못했어요: ${error.message}`)
      setDeleting(false)
    } else {
      navigate('/notes', { state: { notice: '삭제했어요' } })
    }
  }

  const isOwner = user && note.user_id === user.id

  return (
    <article className="detail-page">

      {failure && <ErrorState message={failure} />}

      <div className="detail-top">
        <Link to="/notes" className="detail-back">
          ← ALL NOTES
        </Link>

        <span className="detail-number">
          NO. {pad(1)}
        </span>
      </div>

      <header className="detail-heading">
        <span className="detail-category">
          {note.category}
        </span>

        <h1>{note.title}<span>.</span></h1>

        <div className="detail-meta">
          <span>{note.status}</span>
          <span>
            {new Date(note.created_at).toLocaleDateString('ko-KR')}
          </span>
        </div>
      </header>

      <div className="detail-divider" />

      <section className="detail-body">
        <span className="detail-label">ABOUT THIS NOTE</span>
        <div className="detail-content">
          {note.content}
        </div>
      </section>

      <div className="detail-bottom">
        {isOwner ? (
          <div className="detail-actions">
            <Link to={`/notes/${id}/edit`} className="detail-edit">
              EDIT NOTE ↗
            </Link>

            <Button
              variant="danger"
              onClick={remove}
              disabled={deleting}
            >
              {deleting ? '삭제 중…' : 'DELETE NOTE'}
            </Button>
          </div>
        ) : (
          <small className="detail-owner">
            작성자만 수정·삭제할 수 있어요.
          </small>
        )}

        <Link to="/notes" className="detail-back-bottom">
          BACK TO ARCHIVE ↑
        </Link>
      </div>

    </article>
  )
}

