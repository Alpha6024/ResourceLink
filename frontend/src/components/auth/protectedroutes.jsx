import { Navigate } from 'react-router-dom'
import { useAuth } from './authcontext'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 animate-fade-in">
      <div className="w-10 h-10 rounded-full border-2 border-stone-700 border-t-amber-400 animate-spin" />
      <span className="text-stone-500 text-sm">Loading...</span>
    </div>
  )

  if (!user) return <Navigate to="/login" replace />
  return children
}
