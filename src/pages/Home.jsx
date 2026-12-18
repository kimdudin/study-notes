import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useNotes } from '../hooks/useNotes'
import { Loading, ErrorState, EmptyState } from '../components/Status'
import './Home.css'

const COLORS = ['#5ff08a', '#dfe3c8', '#ee3a0a']
const pad = (n) => String(n).padStart(3, '0')

export default function Home() {
  const { data, loading, error, retry } = useNotes()
  const { state } = useLocation() // 로그아웃 등에서 넘어온 알림 문구
  const [index, setIndex] = useState(0) // 현재 가운데 카드 번호
  const lastMove = useRef(0)
  const touchY = useRef(null)
  const count = data?.length ?? 0

  // 휠/키보드/스와이프가 모두 이 함수로 index state를 바꿈 → 카드 위치가 다시 렌더링됨
  const move = useCallback((d) => {
    const now = Date.now()
    if (now - lastMove.current < 600) return
    lastMove.current = now
    setIndex((i) => Math.min(Math.max(i + d, 0), Math.max(count - 1, 0)))
  }, [count])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [move])

  if (loading) return <Loading />
  if (error) return <ErrorState message={error.message} onRetry={retry} />
  if (count === 0) {
    return <EmptyState message="아직 노트가 없어요"><Link to="/notes/new">첫 노트 쓰기</Link></EmptyState>
  }

  const current = data[index]
  const posOf = (i) => {
    const o = i - index
    return o === 0 ? 'current' : o === -1 ? 'prev' : o === 1 ? 'next' : o < 0 ? 'before' : 'after'
  }

  function onTouchEnd(e) {
    if (touchY.current == null) return
    const dy = touchY.current - e.changedTouches[0].clientY
    if (Math.abs(dy) > 40) move(dy > 0 ? 1 : -1)
    touchY.current = null
  }

  return (
    <section
      className="archive"
      onWheel={(e) => move(e.deltaY > 0 ? 1 : -1)}
      onTouchStart={(e) => (touchY.current = e.touches[0].clientY)}
      onTouchEnd={onTouchEnd}
    >
      <Link className="archive-label" to="/notes">Archive</Link>

      <div className="stage">
        {data.map((n, i) => {
          const pos = posOf(i)
          const style = { '--bg': COLORS[i % COLORS.length] }
          const inner = (
            <>
              <span className="s-top"><span>{n.category}</span><span>No. {pad(i + 1)}</span></span>
              <strong className="s-title">{n.title}</strong>
              <span className="s-foot">
                <span>{n.status}</span>
                <span>{new Date(n.created_at).toLocaleDateString('ko-KR')}</span>
              </span>
            </>
          )
          // 가운데 카드는 상세로 이동, 나머지 카드는 눌러서 가운데로 가져오기
          return pos === 'current'
            ? <Link key={n.id} className="slide" data-pos={pos} style={style} to={`/notes/${n.id}`}>{inner}</Link>
            : <button key={n.id} type="button" className="slide" data-pos={pos} style={style}
                tabIndex={pos === 'prev' || pos === 'next' ? 0 : -1} onClick={() => setIndex(i)}>{inner}</button>
        })}
      </div>

      {/* 투명한 맨 위 레이어: 검은 화면 위에 알림을 띄움 */}
      <div className="archive-layer" aria-live="polite">
        {state?.notice && <p className="archive-toast">{state.notice}</p>}
      </div>

      <Link className="archive-count" to={`/notes/${current.id}`}>
        → <span>{pad(index + 1)}</span><small>/ {pad(count)}</small>
      </Link>
    </section>
  )
}
