import { Outlet } from 'react-router-dom'
import './App.css'
import Navbar from './components/layout/navbar'
import { AuthProvider } from './components/auth/authcontext'

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-stone-950 text-stone-100 font-body">
        <Navbar />
        <main className="pt-16">
          <Outlet />
        </main>
      </div>
    </AuthProvider>
  )
}

export default App