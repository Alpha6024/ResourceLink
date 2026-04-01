import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../../utils/api'
import { RESOURCE_CATEGORIES } from '../../utils/constants'

export default function CreateTwit() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    type: 'offer',
    title: '',
    description: '',
    resourceCategory: 'Space',
    location: '',
    availability: { from: '', to: '' },
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await API.post('/twits', { ...form, sdgTags: ['SDG17'] })
      navigate(`/twit/${res.data._id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post twit')
    } finally {
      setLoading(false)
    }
  }

  const inputCls = 'w-full bg-stone-800 border border-stone-700 text-stone-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:shadow-lg focus:shadow-amber-400/5 transition-all placeholder-stone-600'

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-10 animate-fade-in">
      <div className="mb-6 sm:mb-8 animate-slide-down">
        <h1 className="font-display text-2xl sm:text-3xl font-black text-stone-100">Post a Twit</h1>
        <p className="text-stone-500 mt-1 text-sm">Share a resource or request what you need</p>
        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-amber-400/10 border border-amber-400/30 rounded-full">
          <span className="w-5 h-5 rounded bg-amber-400 flex items-center justify-center text-stone-950 font-black text-xs">17</span>
          <span className="text-xs text-amber-400 font-medium">SDG 17 · Partnerships for Goals</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6 animate-slide-up">
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm px-4 py-3 rounded-xl animate-scale-in">
            {error}
          </div>
        )}

        {/* Type Toggle */}
        <div>
          <label className="block text-sm font-medium text-stone-400 mb-3">I am...</label>
          <div className="flex flex-col sm:flex-row gap-3">
            {[
              { val: 'offer', label: '📤 Offering a resource', desc: 'I have something to share' },
              { val: 'request', label: '📥 Requesting a resource', desc: 'I need something' },
            ].map((opt) => (
              <button
                key={opt.val}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, type: opt.val }))}
                className={`flex-1 p-4 rounded-2xl border text-left transition-all active:scale-95 ${
                  form.type === opt.val
                    ? 'border-amber-400 bg-amber-400/10 shadow-lg shadow-amber-400/10'
                    : 'border-stone-700 bg-stone-800 hover:border-stone-600'
                }`}
              >
                <div className="font-semibold text-sm text-stone-100">{opt.label}</div>
                <div className="text-xs text-stone-500 mt-0.5">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-stone-400 mb-3">Resource Category</label>
          <div className="grid grid-cols-3 gap-2">
            {RESOURCE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, resourceCategory: cat.id }))}
                className={`p-3 rounded-xl border text-center transition-all active:scale-95 ${
                  form.resourceCategory === cat.id
                    ? 'border-amber-400 bg-amber-400/10 shadow-md shadow-amber-400/10'
                    : 'border-stone-700 bg-stone-800 hover:border-stone-600'
                }`}
              >
                <span className="text-xl sm:text-2xl block">{cat.icon}</span>
                <span className="text-xs text-stone-300 mt-1">{cat.id}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-stone-400 mb-2">Title</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className={inputCls}
            placeholder="e.g. 2 Empty Classrooms available on weekends"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-stone-400 mb-2">Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={`${inputCls} resize-none h-28`}
            placeholder="Describe the resource, requirements, who it's for..."
            required
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-stone-400 mb-2">Location <span className="text-stone-600">(optional)</span></label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className={inputCls}
            placeholder="City, State or Remote"
          />
        </div>

        {/* Availability */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="block text-sm font-medium text-stone-400 mb-2">Available From</label>
            <input
              type="date"
              value={form.availability.from}
              onChange={(e) => setForm({ ...form, availability: { ...form.availability, from: e.target.value } })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-400 mb-2">Available Until</label>
            <input
              type="date"
              value={form.availability.to}
              onChange={(e) => setForm({ ...form, availability: { ...form.availability, to: e.target.value } })}
              className={inputCls}
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 font-bold text-stone-950 bg-amber-400 rounded-xl hover:bg-amber-300 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-amber-400/20 active:scale-95 disabled:opacity-50 text-base"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-5 h-5 border-2 border-stone-950/30 border-t-stone-950 rounded-full animate-spin" />
              Posting...
            </span>
          ) : '🚀 Post Twit'}
        </button>
      </form>
    </div>
  )
}
