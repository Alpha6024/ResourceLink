import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import API from '../../utils/api'
import { useAuth } from '../auth/authcontext'
import { RESOURCE_CATEGORIES, ORG_COLORS } from '../../utils/constants'
import AgreementModal from '../shared/agreementmodal'

export default function TwitDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [twit, setTwit] = useState(null)
  const [loading, setLoading] = useState(true)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [showAgreement, setShowAgreement] = useState(false)

  useEffect(() => {
    API.get(`/twits/${id}`)
      .then((res) => setTwit(res.data))
      .catch(() => navigate('/feed'))
      .finally(() => setLoading(false))
  }, [id])

  const handleComment = async (e) => {
    e.preventDefault()
    if (!comment.trim()) return
    setSubmitting(true)
    try {
      const res = await API.post(`/twits/${id}/comment`, { text: comment })
      setTwit((prev) => ({ ...prev, comments: res.data }))
      setComment('')
    } catch {}
    setSubmitting(false)
  }

  const handleDelete = async () => {
    if (!confirm('Delete this twit?')) return
    await API.delete(`/twits/${id}`)
    navigate('/feed')
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-96 gap-4 animate-fade-in">
      <div className="w-10 h-10 rounded-full border-2 border-stone-700 border-t-amber-400 animate-spin" />
      <span className="text-stone-500 text-sm">Loading twit...</span>
    </div>
  )
  if (!twit) return null

  const isOwner = user?._id === twit.author?._id
  const cat = RESOURCE_CATEGORIES.find((c) => c.id === twit.resourceCategory)

  const statusColors = {
    open: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
    matched: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    closed: 'text-stone-500 bg-stone-500/10 border-stone-500/30',
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 animate-fade-in">
      <button
        onClick={() => navigate(-1)}
        className="text-stone-500 hover:text-amber-400 text-sm mb-6 flex items-center gap-1 transition-all hover:-translate-x-1"
      >
        ← Back to feed
      </button>

      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 sm:p-7 mb-6 animate-slide-up hover:border-stone-700 transition-all">
        {/* Author Header */}
        <div className="flex items-start justify-between mb-6 gap-2">
          <Link to={`/profile/${twit.author?._id}`} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center text-sm font-bold text-amber-400 group-hover:border-amber-400 group-hover:scale-110 transition-all">
              {twit.author?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-stone-200 group-hover:text-amber-400 transition-colors">{twit.author?.name}</span>
                {twit.author?.trusted && <span title="Trusted Partner">✅</span>}
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full border ${ORG_COLORS[twit.author?.orgType]}`}>
                {twit.author?.orgType}
              </span>
            </div>
          </Link>
          <div className="flex flex-col items-end gap-1">
            <span className={`text-xs font-bold px-3 py-1 rounded-full border uppercase ${twit.type === 'offer' ? 'text-sky-400 bg-sky-400/10 border-sky-400/30' : 'text-violet-400 bg-violet-400/10 border-violet-400/30'}`}>
              {twit.type}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[twit.status]}`}>
              {twit.status}
            </span>
          </div>
        </div>

        {/* Category + Title */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl animate-float">{cat?.icon}</span>
          <span className="text-xs text-stone-500 font-medium uppercase tracking-wider">{twit.resourceCategory}</span>
        </div>
        <h1 className="font-display text-2xl font-black text-stone-100 mb-4">{twit.title}</h1>
        <p className="text-stone-300 leading-relaxed mb-6">{twit.description}</p>

        {/* Availability */}
        {(twit.availability?.from || twit.availability?.to) && (
          <div className="flex gap-4 mb-5 text-sm text-stone-400 bg-stone-800 rounded-xl p-4">
            {twit.availability?.from && (
              <div><span className="text-stone-600 text-xs block">From</span>{new Date(twit.availability.from).toLocaleDateString()}</div>
            )}
            {twit.availability?.to && (
              <div><span className="text-stone-600 text-xs block">Until</span>{new Date(twit.availability.to).toLocaleDateString()}</div>
            )}
          </div>
        )}

        {/* SDG17 Badge */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/10 border border-amber-400/30 rounded-full text-xs font-semibold text-amber-400">
            <span className="w-4 h-4 rounded bg-amber-400 text-stone-950 font-black flex items-center justify-center text-xs">17</span>
            SDG 17 · Partnerships for Goals
          </span>
        </div>

        {twit.location && <p className="text-sm text-stone-500 mb-6">📍 {twit.location}</p>}

        {/* Actions */}
        <div className="flex gap-3 flex-wrap">
          {!isOwner && twit.status === 'open' && (
            <button
              onClick={() => setShowAgreement(true)}
              className="px-6 py-2.5 bg-amber-400 text-stone-950 font-bold rounded-xl hover:bg-amber-300 transition-all hover:scale-105 hover:shadow-lg hover:shadow-amber-400/20 text-sm"
            >
              ✍️ Propose Agreement
            </button>
          )}
          {isOwner && (
            <>
              {twit.status === 'open' && (
                <button
                  onClick={async () => {
                    await API.put(`/twits/${id}/status`, { status: 'closed' })
                    setTwit((prev) => ({ ...prev, status: 'closed' }))
                  }}
                  className="px-5 py-2.5 bg-stone-800 border border-stone-700 text-stone-300 rounded-xl hover:border-stone-600 hover:bg-stone-700 text-sm transition-all"
                >
                  Mark Closed
                </button>
              )}
              <button
                onClick={handleDelete}
                className="px-5 py-2.5 text-rose-400 border border-rose-400/30 rounded-xl hover:bg-rose-400/10 text-sm transition-all"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>

      {/* Comments */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 sm:p-6 animate-slide-up delay-100">
        <h2 className="font-display font-bold text-stone-200 mb-5">
          Comments ({twit.comments?.length || 0})
        </h2>

        <form onSubmit={handleComment} className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-6">
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Ask a question or express interest..."
            className="flex-1 bg-stone-800 border border-stone-700 text-stone-100 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-400 focus:shadow-lg focus:shadow-amber-400/5 placeholder-stone-600 transition-all"
          />
          <button
            type="submit"
            disabled={submitting || !comment.trim()}
            className="sm:px-5 py-2.5 bg-amber-400 text-stone-950 font-bold rounded-xl hover:bg-amber-300 disabled:opacity-40 text-sm transition-all hover:scale-105 w-full sm:w-auto"
          >
            Send
          </button>
        </form>

        <div className="space-y-4">
          {twit.comments?.length === 0 && (
            <p className="text-stone-600 text-sm text-center py-4">No comments yet. Be the first!</p>
          )}
          {twit.comments?.map((c, i) => (
            <div key={i} className="flex gap-3 animate-slide-up" style={{ animationDelay: `${i * 50}ms` }}>
              <Link to={`/profile/${c.user?._id}`} className="w-8 h-8 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center text-xs font-bold text-amber-400 shrink-0 hover:border-amber-400 hover:scale-110 transition-all">
                {c.user?.name?.charAt(0).toUpperCase()}
              </Link>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-stone-300">{c.user?.name}</span>
                  <span className="text-xs text-stone-600">{new Date(c.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-stone-400">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showAgreement && (
        <AgreementModal
          twit={twit}
          onClose={() => setShowAgreement(false)}
          onSuccess={() => {
            setShowAgreement(false)
            setTwit((prev) => ({ ...prev, status: 'matched' }))
          }}
        />
      )}
    </div>
  )
}
