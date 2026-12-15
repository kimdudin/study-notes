import { Link } from 'react-router-dom'
export default function NoteCard({ note }) {
  return (
    <Link className="card" to={`/notes/${note.id}`}>
      <strong>{note.title}</strong>
      <small>{note.category} / <mark>{note.status}</mark></small>
    </Link>
  )
}
