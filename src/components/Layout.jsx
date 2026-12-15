import { NavLink, Outlet, useLocation } from 'react-router-dom'
export default function Layout() {
  const { state } = useLocation()
  return (
    <>
      <header>
        <NavLink to="/" end>홈</NavLink>
        <NavLink to="/notes" end>노트 목록</NavLink>
        <NavLink to="/notes/new">새 노트</NavLink>
      </header>
      <main>
        {state?.notice && <p className="notice" role="status">{state.notice}</p>}
        <Outlet />
      </main>
    </>
  )
}
