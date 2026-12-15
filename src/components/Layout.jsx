import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { state } = useLocation()
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  async function logout(e) {
    e.preventDefault()
    await signOut()
    navigate('/', { state: { notice: '로그아웃했어요' } })
  }
  return (
    <>
      <header>
        <NavLink to="/" end>홈</NavLink>
        <NavLink to="/notes" end>노트 목록</NavLink>
        <NavLink to="/notes/new">새 노트</NavLink>
        {user
          ? <a href="#logout" onClick={logout}>로그아웃</a>
          : <NavLink to="/login">로그인</NavLink>}
      </header>
      <main>
        {state?.notice && <p className="notice" role="status">{state.notice}</p>}
        <Outlet />
      </main>
    </>
  )
}
