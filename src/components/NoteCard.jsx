import { memo } from 'react'
import { Link } from 'react-router-dom'

// React.memo: note가 같으면 다시 그리지 않음
export default memo(function NoteCard({ note }) {
  return (
    <Link className="card" to={`/notes/${note.id}`}>
      <strong>{note.title}</strong>
      <small>{note.category} / <mark>{note.status}</mark></small>
    </Link>
  )
})
