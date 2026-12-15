import { useState } from 'react'
import { useNotes } from '../hooks/useNotes'
import NoteCard from '../components/NoteCard'
import { Select } from '../components/Field'
import { Loading, ErrorState, EmptyState } from '../components/Status'
import { CATEGORIES, STATUSES } from '../lib/constants'

export default function NoteList() {
  const { data, loading, error, retry } = useNotes()
  const [category, setCategory] = useState('전체')
  const [status, setStatus] = useState('전체')
  if (loading) return <Loading />
  if (error) return <ErrorState message={error.message} onRetry={retry} />
  const notes = data.filter((n) =>
    (category === '전체' || n.category === category) &&
    (status === '전체' || n.status === status))
  return (
    <>
      <h1>노트 목록</h1>
      <Select label="분야" value={category} onChange={(e) => setCategory(e.target.value)} options={['전체', ...CATEGORIES]} />
      <Select label="진행 상태" value={status} onChange={(e) => setStatus(e.target.value)} options={['전체', ...STATUSES]} />
      {notes.length === 0
        ? <EmptyState message="조건에 맞는 노트가 없어요" />
        : notes.map((n) => <NoteCard key={n.id} note={n} />)}
    </>
  )
}
