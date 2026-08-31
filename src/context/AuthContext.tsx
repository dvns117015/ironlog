import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabaseClient'

type AuthResult = { ok: true } | { ok: false; error: string }

interface AuthState {
  userId: string | null
  email: string | null
  displayName: string | null
  loading: boolean
  login: (email: string, password: string) => Promise<AuthResult>
  register: (email: string, displayName: string, password: string) => Promise<AuthResult>
  logout: () => void
}

const AuthContext = createContext<AuthState | null>(null)

function translateAuthError(message: string): string {
  if (message.includes('Invalid login credentials')) return 'Sai email hoặc mật khẩu.'
  if (message.includes('User already registered')) return 'Email này đã được đăng ký.'
  if (message.includes('Password should be at least')) return 'Mật khẩu cần tối thiểu 6 ký tự.'
  if (message.includes('Unable to validate email address')) return 'Email không hợp lệ.'
  return message
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  const login: AuthState['login'] = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (error) return { ok: false, error: translateAuthError(error.message) }
    return { ok: true }
  }

  const register: AuthState['register'] = async (email, displayName, password) => {
    const { error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { display_name: displayName.trim() || email.trim() } },
    })
    if (error) return { ok: false, error: translateAuthError(error.message) }
    return { ok: true }
  }

  const logout = () => {
    supabase.auth.signOut()
  }

  const userId = session?.user.id ?? null
  const email = session?.user.email ?? null
  const displayName = (session?.user.user_metadata?.display_name as string | undefined) ?? email

  return (
    <AuthContext.Provider value={{ userId, email, displayName, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
