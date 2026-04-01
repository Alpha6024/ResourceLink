import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/authcontext'
import { useState } from 'react'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
    setMenuOpen(false)
  }

  const isActive = (path) => location.pathname === path

  const linkCls = (path) =>
    `px-3 py-1.5 text-sm transition-all rounded-lg ${
      isActive(path)
        ? 'text-amber-400 bg-amber-400/10'
        : 'text-stone-300 hover:text-amber-400 hover:bg-stone-800'
    }`

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/90 backdrop-blur border-b border-stone-800 animate-slide-down">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to={user ? '/feed' : '/'}
          className="flex items-center gap-2 group"
        >
          <span className="text-2xl group-hover:animate-float transition-all">🔗</span>
          <span className="font-display text-xl font-bold tracking-tight">
            Resource<span className="text-amber-400">Link</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden sm:flex items-center gap-1">
          {user ? (
            <>
              <Link to="/feed" className={linkCls('/feed')}>Feed</Link>
              <Link
                to="/twit/new"
                className="px-4 py-1.5 text-sm font-semibold bg-amber-400 text-stone-950 rounded-full hover:bg-amber-300 transition-all hover:scale-105 shadow-md shadow-amber-400/20 ml-1"
              >
                + Twit
              </Link>
              <Link
                to={`/profile/${user._id}`}
                className="flex items-center gap-2 px-3 py-1.5 text-sm text-stone-300 hover:text-amber-400 transition-all rounded-lg hover:bg-stone-800 ml-1"
              >
                <div className="w-7 h-7 rounded-full bg-stone-700 border border-stone-600 flex items-center justify-center text-xs font-bold text-amber-400">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span className="hidden md:inline">{user.name?.split(' ')[0]}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 text-sm text-stone-500 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={linkCls('/login')}>Login</Link>
              <Link
                to="/register"
                className="px-4 py-1.5 text-sm font-semibold bg-amber-400 text-stone-950 rounded-full hover:bg-amber-300 transition-all hover:scale-105 ml-1"
              >
                Join Free
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-stone-800 transition-all"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-stone-400 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-stone-400 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-stone-400 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="sm:hidden border-t border-stone-800 bg-stone-950 px-4 py-4 space-y-2 animate-slide-down">
          {user ? (
            <>
              <Link to="/feed" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-stone-300 hover:text-amber-400 hover:bg-stone-800 transition-all text-sm">Feed</Link>
              <Link to="/twit/new" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-stone-300 hover:text-amber-400 hover:bg-stone-800 transition-all text-sm">+ Post Twit</Link>
              <Link to={`/profile/${user._id}`} onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-stone-300 hover:text-amber-400 hover:bg-stone-800 transition-all text-sm">My Profile</Link>
              <button onClick={handleLogout} className="block w-full text-left px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-400/10 transition-all text-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-stone-300 hover:text-amber-400 hover:bg-stone-800 transition-all text-sm">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-xl text-amber-400 font-semibold hover:bg-amber-400/10 transition-all text-sm">Join Free</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
