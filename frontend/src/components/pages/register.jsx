import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/authcontext'
import { ORG_TYPES } from '../../utils/constants'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', orgType: 'Individual' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register(form)
      navigate('/feed')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const inputCls = 'w-full bg-stone-800 border border-stone-700 text-stone-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:shadow-lg focus:shadow-amber-400/5 transition-all placeholder-stone-600'

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-400/5 rounded-full blur-3xl pointer-events-none animate-blob" />

      <div className="w-full max-w-md relative animate-scale-in">
        <div className="text-center mb-8 animate-slide-down">
          <span className="text-5xl block mb-3 animate-float">🔗</span>
          <h1 className="font-display text-3xl font-black text-stone-100">Join ResourceLink</h1>
          <p className="text-stone-500 mt-1">Start sharing & finding resources for good</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-stone-900 border border-stone-800 rounded-2xl p-8 space-y-5 animate-slide-up delay-100 hover:border-stone-700 transition-all">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm px-4 py-3 rounded-xl animate-scale-in">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-stone-400 mb-2">Full Name / Org Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputCls}
              placeholder="Sunrise NGO / Jane Doe"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-400 mb-2">Organization Type</label>
            <select
              value={form.orgType}
              onChange={(e) => setForm({ ...form, orgType: e.target.value })}
              className={inputCls}
            >
              {ORG_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-400 mb-2">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={inputCls}
              placeholder="you@organization.org"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-400 mb-2">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className={inputCls}
              placeholder="Min 6 characters"
              minLength={6}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 font-bold text-stone-950 bg-amber-400 rounded-xl hover:bg-amber-300 transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-amber-400/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-stone-950/30 border-t-stone-950 rounded-full animate-spin" />
                Creating account...
              </span>
            ) : 'Create Account'}
          </button>

          <p className="text-center text-sm text-stone-500">
            Already have an account?{' '}
            <Link to="/login" className="text-amber-400 hover:text-amber-300 font-medium transition-colors">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
