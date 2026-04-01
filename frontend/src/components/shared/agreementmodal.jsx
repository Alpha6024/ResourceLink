import { useState } from 'react'
import API from '../../utils/api'
import { useAuth } from '../auth/authcontext'

export default function AgreementModal({ twit, onClose, onSuccess }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ terms: '', startDate: '', endDate: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await API.post('/agreements', {
        twitId: twit._id,
        offerer: twit.author._id,
        requester: user._id,
        terms: form.terms,
        startDate: form.startDate,
        endDate: form.endDate,
      })
      setSuccess(true)
      setTimeout(() => onSuccess(), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit agreement')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full sm:max-w-lg bg-stone-900 border border-stone-700 rounded-t-3xl sm:rounded-2xl p-5 sm:p-7 shadow-2xl shadow-black/50 animate-scale-in">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-black text-xl text-stone-100">✍️ Propose Agreement</h2>
          <button
            onClick={onClose}
            className="text-stone-500 hover:text-stone-300 text-xl w-8 h-8 flex items-center justify-center rounded-lg hover:bg-stone-800 transition-all"
          >
            ✕
          </button>
        </div>

        {/* Twit Summary */}
        <div className="bg-stone-800 rounded-xl p-4 mb-6 border border-stone-700">
          <p className="text-xs text-stone-500 mb-1 uppercase tracking-wider">Resource</p>
          <p className="font-semibold text-stone-200">{twit.title}</p>
          <p className="text-sm text-stone-400 mt-1">by {twit.author?.name} · {twit.author?.orgType}</p>
        </div>

        {success ? (
          <div className="text-center py-6 animate-scale-in">
            <span className="text-5xl block mb-3 animate-float">🎉</span>
            <p className="text-emerald-400 font-bold text-lg">Agreement Proposed!</p>
            <p className="text-stone-500 text-sm mt-1">The resource owner will review your proposal.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm px-4 py-3 rounded-xl animate-scale-in">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-stone-400 mb-2">Terms & Conditions</label>
              <textarea
                value={form.terms}
                onChange={(e) => setForm({ ...form, terms: e.target.value })}
                className="w-full bg-stone-800 border border-stone-700 text-stone-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:shadow-lg focus:shadow-amber-400/5 resize-none h-28 placeholder-stone-600 transition-all"
                placeholder="Describe how you intend to use this resource, any commitments, return conditions..."
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-400 mb-2">Start Date</label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 text-stone-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-400 mb-2">End Date</label>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  className="w-full bg-stone-800 border border-stone-700 text-stone-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 transition-all"
                  required
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 border border-stone-700 text-stone-400 rounded-xl hover:border-stone-600 hover:bg-stone-800 text-sm transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-3 bg-amber-400 text-stone-950 font-bold rounded-xl hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-400/20 disabled:opacity-50 text-sm transition-all"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-stone-950/30 border-t-stone-950 rounded-full animate-spin" />
                    Submitting...
                  </span>
                ) : 'Submit Proposal'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
