
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState, useEffect } from 'react'

export default function Layout() {
  const { state } = useLocation()
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  async function logout(e) {
    e.preventDefault()
    await signOut()
    navigate('/', { state: { notice: '로그아웃했어요' } })
  }

  return (
    <div className="app-layout">
      <header className="site-header">
        <nav className="site-nav">
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/notes" end>노트 목록</NavLink>
          <NavLink to="/notes/new">새 노트</NavLink>

          {user
            ? <a href="#logout" onClick={logout}>로그아웃</a>
            : <NavLink to="/login">로그인</NavLink>}
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
        >
          {theme === 'light' ? 'DARK' : 'LIGHT'}
        </button>
      </header>

      <main>
        {state?.notice && (
          <p className="notice" role="status">{state.notice}</p>
        )}
        <Outlet />
      </main>
    </div>
  )
}
