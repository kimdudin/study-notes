import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

// 전역 상태: 로그인 사용자 (Context)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession()
      .then(({ data }) => setUser(data.session?.user ?? null))
      .catch(() => {})
      .finally(() => setLoading(false))
    const { data } = supabase.auth.onAuthStateChange((_event, session) =>
      setUser(session?.user ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  // useMemo: user/loading이 바뀔 때만 새 값을 만들어 불필요한 리렌더링을 줄임
  const value = useMemo(() => ({
    user,
    loading,
    signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    signUp: (email, password) => supabase.auth.signUp({ email, password }),
    signOut: () => supabase.auth.signOut(),
  }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
