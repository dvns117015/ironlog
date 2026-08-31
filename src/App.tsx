import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import { BottomNav } from './components/BottomNav'
import { Login } from './pages/Login'
import { Privacy } from './pages/Privacy'
import { Terms } from './pages/Terms'
import { Dashboard } from './pages/Dashboard'
import { NewWorkout } from './pages/NewWorkout'
import { ActiveWorkout } from './pages/ActiveWorkout'
import { History } from './pages/History'
import { HistoryDetail } from './pages/HistoryDetail'
import { ExerciseLibrary } from './pages/ExerciseLibrary'
import { Profile } from './pages/Profile'

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { userId, loading } = useAuth()
  const location = useLocation()
  if (loading) return <div className="flex min-h-screen items-center justify-center text-gray-500">Đang tải…</div>
  if (!userId) return <Navigate to="/login" state={{ from: location }} replace />
  return <>{children}</>
}

function AppShell() {
  const location = useLocation()
  const hideNav = location.pathname.startsWith('/workout/active') || location.pathname.startsWith('/workout/new')

  return (
    <>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/workout/new" element={<NewWorkout />} />
        <Route path="/workout/active" element={<ActiveWorkout />} />
        <Route path="/history" element={<History />} />
        <Route path="/history/:id" element={<HistoryDetail />} />
        <Route path="/exercises" element={<ExerciseLibrary />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route
        path="/*"
        element={
          <RequireAuth>
            <DataProvider>
              <AppShell />
            </DataProvider>
          </RequireAuth>
        }
      />
    </Routes>
  )
}
