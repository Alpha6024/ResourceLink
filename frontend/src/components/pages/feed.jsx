import { useState, useEffect } from 'react'
import API from '../../utils/api'
import TwitCard from '../shared/twitcard'
import { RESOURCE_CATEGORIES } from '../../utils/constants'

export default function Feed() {
  const [twits, setTwits] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ type: '', category: '', search: '' })
  const [filtersOpen, setFiltersOpen] = useState(false)

  const fetchTwits = async () => {
    setLoading(true)
    try {
      const params = {}
      if (filters.type) params.type = filters.type
      if (filters.category) params.category = filters.category
      if (filters.search) params.search = filters.search
      const res = await API.get('/twits', { params })
      setTwits(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTwits() }, [filters])

  const setFilter = (key, val) =>
    setFilters((prev) => ({ ...prev, [key]: prev[key] === val ? '' : val }))

  const hasFilters = filters.type || filters.category

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 py-6 sm:py-8 animate-fade-in">

      {/* Search + Filter toggle row */}
      <div className="flex gap-2 mb-4 animate-slide-down">
        <input
          type="text"
          placeholder="🔍  Search resources..."
          value={filters.search}
          onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
          className="flex-1 bg-stone-900 border border-stone-800 text-stone-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 transition-all placeholder-stone-600"
        />
        {/* Mobile filter toggle */}
        <button
          onClick={() => setFiltersOpen((v) => !v)}
          className={`lg:hidden flex items-center gap-1.5 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
            hasFilters
              ? 'border-amber-400/50 bg-amber-400/10 text-amber-400'
              : 'border-stone-800 bg-stone-900 text-stone-400 hover:text-stone-200'
          }`}
        >
          ⚙️ {hasFilters ? 'Filtered' : 'Filter'}
        </button>
      </div>

      {/* Mobile filter panel */}
      {filtersOpen && (
        <div className="lg:hidden bg-stone-900 border border-stone-800 rounded-2xl p-4 mb-4 animate-slide-down space-y-4">
          <div>
            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Type</p>
            <div className="flex gap-2">
              {['offer', 'request'].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter('type', t)}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                    filters.type === t
                      ? 'bg-amber-400/10 text-amber-400 border border-amber-400/30'
                      : 'text-stone-400 bg-stone-800 border border-stone-700 hover:text-stone-200'
                  }`}
                >
                  {t === 'offer' ? '📤 Offering' : '📥 Requesting'}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">Category</p>
            <div className="grid grid-cols-3 gap-2">
              {RESOURCE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilter('category', cat.id)}
                  className={`py-2 px-2 rounded-xl text-xs text-center transition-all ${
                    filters.category === cat.id
                      ? 'bg-amber-400/10 text-amber-400 border border-amber-400/30'
                      : 'text-stone-400 bg-stone-800 border border-stone-700 hover:text-stone-200'
                  }`}
                >
                  {cat.icon} {cat.id}
                </button>
              ))}
            </div>
          </div>
          {hasFilters && (
            <button
              onClick={() => { setFilters({ type: '', category: '', search: '' }); setFiltersOpen(false) }}
              className="text-xs text-rose-400 hover:text-rose-300 transition-colors"
            >
              ✕ Clear filters
            </button>
          )}
        </div>
      )}

      <div className="flex gap-6">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block w-52 shrink-0 space-y-6 animate-slide-up">
          <div>
            <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Type</h3>
            <div className="space-y-1">
              {['offer', 'request'].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter('type', t)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    filters.type === t
                      ? 'bg-amber-400/10 text-amber-400 border border-amber-400/30'
                      : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
                  }`}
                >
                  {t === 'offer' ? '📤 Offering' : '📥 Requesting'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Category</h3>
            <div className="space-y-1">
              {RESOURCE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilter('category', cat.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${
                    filters.category === cat.id
                      ? 'bg-amber-400/10 text-amber-400 border border-amber-400/30'
                      : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800'
                  }`}
                >
                  {cat.icon} {cat.id}
                </button>
              ))}
            </div>
          </div>

          {hasFilters && (
            <button
              onClick={() => setFilters({ type: '', category: '', search: '' })}
              className="text-xs text-rose-400 hover:text-rose-300 transition-colors"
            >
              ✕ Clear filters
            </button>
          )}
        </aside>

        {/* Twits Grid */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="skeleton rounded-2xl h-52" />
              ))}
            </div>
          ) : twits.length === 0 ? (
            <div className="text-center py-20 text-stone-600 animate-fade-in">
              <span className="text-5xl block mb-4 animate-float">📭</span>
              <p className="text-lg font-medium">No twits found</p>
              <p className="text-sm mt-1">Try changing your filters or be the first to post!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {twits.map((twit, i) => (
                <div key={twit._id} className="animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
                  <TwitCard twit={twit} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
