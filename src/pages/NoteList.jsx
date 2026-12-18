
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useNotes } from '../hooks/useNotes'
import { Select } from '../components/Field'
import { Loading, ErrorState, EmptyState } from '../components/Status'
import { CATEGORIES, STATUSES } from '../lib/constants'
import './NoteList.css'

const COLORS = ['#5ff08a', '#dfe3c8', '#ee3a0a']

const pad = (n) => String(n).padStart(3, '0')

export default function NoteList() {
  const { data, loading, error, retry } = useNotes()

  const [category, setCategory] = useState('전체')
  const [status, setStatus] = useState('전체')

  const notes = useMemo(() => (data ?? []).filter((n) =>
    (category === '전체' || n.category === category) &&
    (status === '전체' || n.status === status)
  ), [data, category, status])

  if (loading) return <Loading />
  if (error) return <ErrorState message={error.message} onRetry={retry} />

  return (
    <section className="notes-page">

      <div className="notes-heading">
        <span>PERSONAL ARCHIVE / 2026</span>
        <h1>All Notes<span>.</span></h1>
        <p>기록하고, 정리하고, 완성하는 나만의 공간.</p>
      </div>

      <div className="notes-filters">
        <div className="filter-item">
          <span>CATEGORY</span>
          <Select
            label="분야"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={['전체', ...CATEGORIES]}
          />
        </div>

        <div className="filter-item">
          <span>STATUS</span>
          <Select
            label="진행 상태"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={['전체', ...STATUSES]}
          />
        </div>

        <div className="notes-total">
          <strong>{pad(notes.length)}</strong>
          <span>NOTES</span>
        </div>
      </div>

      <div className="notes-list-heading">
        <span>INDEX</span>
        <span>TITLE / CATEGORY</span>
        <span>STATUS</span>
      </div>

      {notes.length === 0 ? (
        <EmptyState message="조건에 맞는 노트가 없어요" />
      ) : (
        <div className="archive-list">
          {notes.map((n, i) => (
            <Link
              key={n.id}
              to={`/notes/${n.id}`}
              className="archive-note"
              style={{ '--note-bg': COLORS[i % COLORS.length] }}
            >
              <span className="note-index">
                {pad(i + 1)}
              </span>

              <div className="note-info">
                <span className="note-category">{n.category}</span>
                <strong>{n.title}</strong>
                <small>
                  {new Date(n.created_at).toLocaleDateString('ko-KR')}
                </small>
              </div>

              <span className="note-status">{n.status}</span>

              <span className="note-arrow">↗</span>
            </Link>
          ))}
        </div>
      )}

      <div className="notes-footer">
        <Link to="/">BACK TO HOME ↗</Link>
        <Link to="/notes/new">CREATE NEW NOTE +</Link>
      </div>

    </section>
  )
}
