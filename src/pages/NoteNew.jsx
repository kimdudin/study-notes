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
  return (
    <section className="archive-page note-page">
      <p className="eyebrow">NEW ARCHIVE / NOTE</p>
      <h1>새로운 기록을<br />시작하세요.</h1>
      <p className="page-description">오늘의 생각과 공부를 나만의 아카이브에 기록해 보세요.</p>
      <NoteForm submitLabel="저장하기 →" onSubmit={create} />
    </section>
  )
}