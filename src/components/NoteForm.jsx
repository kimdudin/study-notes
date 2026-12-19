import { useState } from 'react'
import Button from './Button'
import { Input, Select, Textarea } from './Field'
import { ErrorState } from './Status'
import { CATEGORIES, STATUSES } from '../lib/constants'

export default function NoteForm({ initial, submitLabel, onSubmit }) {
  const [form, setForm] = useState({
    title: initial?.title ?? '',
    category: initial?.category ?? CATEGORIES[0],
    status: initial?.status ?? STATUSES[0],
    content: initial?.content ?? '',
  })
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState('')
  const [saving, setSaving] = useState(false)
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    const next = {}
    if (!form.title.trim()) next.title = '제목을 입력해 주세요'
    if (!form.content.trim()) next.content = '공부 내용을 입력해 주세요'
    setErrors(next)
    if (Object.keys(next).length) return
    setSaving(true)
    setFailure('')
    const { error } = await onSubmit(form)
    if (error) {
      setFailure(`저장하지 못했어요: ${error.message}`)
      setSaving(false)
    }
  }

  return (
    <form className="archive-form note-form" onSubmit={submit}>
      {failure && <ErrorState message={failure} />}
      <Input label="제목" name="title" value={form.title} onChange={change} error={errors.title} />
      <Select label="분야" name="category" value={form.category} onChange={change} options={CATEGORIES} />
      <Select label="진행 상태" name="status" value={form.status} onChange={change} options={STATUSES} />
      <Textarea label="공부 내용" name="content" value={form.content} onChange={change} error={errors.content} />
      <small>{form.content.length}자</small>
      <Button disabled={saving}>{saving ? '저장 중…' : submitLabel}</Button>
    </form>
  )
}