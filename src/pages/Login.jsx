import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from '../components/Button'
import { Input } from '../components/Field'
import { ErrorState } from '../components/Status'

export default function Login() {
  const { user, signIn, signUp } = useAuth()
  const { state } = useLocation()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState('')
  const [info, setInfo] = useState('')
  const [busy, setBusy] = useState(false)
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  if (user) return <Navigate to={state?.from ?? '/notes'} replace state={{ notice: '로그인했어요' }} />

  async function submit(e) {
    e.preventDefault()
    const next = {}
    if (!form.email.includes('@')) next.email = '이메일을 확인해 주세요'
    if (form.password.length < 6) next.password = '비밀번호는 6자 이상이에요'
    setErrors(next)
    if (Object.keys(next).length) return
    setBusy(true)
    setFailure('')
    setInfo('')
    const { data, error } = await (mode === 'login' ? signIn : signUp)(form.email, form.password)
    setBusy(false)
    if (error) setFailure(error.message)
    else if (mode === 'signup' && !data.session) {
      setInfo('확인 메일을 보냈어요. 메일의 링크를 누른 뒤 로그인해 주세요.')
    }
  }

  return (
    <section className="archive-page login-page">
      <p className="eyebrow">MEMBER ACCESS</p>
      <h1>{mode === 'login' ? <>Welcome<br />to Archive.</> : <>Join the<br />Archive.</>}</h1>
      <p className="page-description">로그인하고 나만의 기록을 관리하세요.</p>
      <form className="archive-form login-form" onSubmit={submit}>
        {failure && <ErrorState message={failure} />}
        {info && <p className="notice">{info}</p>}
        <Input label="이메일" name="email" type="email" value={form.email} onChange={change} error={errors.email} />
        <Input label="비밀번호" name="password" type="password" value={form.password} onChange={change} error={errors.password} />
        <Button disabled={busy}>{busy ? '처리 중…' : mode === 'login' ? 'LOGIN →' : 'SIGN UP →'}</Button>
      </form>
      <button className="mode-switch" type="button" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setFailure(''); setInfo('') }}>
        {mode === 'login' ? '처음이신가요? 회원가입' : '계정이 있어요? 로그인'}
      </button>
    </section>
  )
}