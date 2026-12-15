import { Link } from 'react-router-dom'
import { useNotes } from '../hooks/useNotes'
import { Loading, ErrorState, EmptyState } from '../components/Status'
import { STATUSES } from '../lib/constants'

export default function Home() {
  const { data, loading, error, retry } = useNotes()
  if (loading) return <Loading />
  if (error) return <ErrorState message={error.message} onRetry={retry} />
  return (
    <>
      <h1>AI와 함께하는 개발 공부 노트</h1>
      {data.length === 0 ? (
        <EmptyState message="아직 노트가 없어요"><Link to="/notes/new">첫 노트 쓰기</Link></EmptyState>
      ) : (
        <ul>{STATUSES.map((s) => <li key={s}>{s}: {data.filter((n) => n.status === s).length}개</li>)}</ul>
      )}
    </>
  )
}
