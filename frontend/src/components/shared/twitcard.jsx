import { Link } from 'react-router-dom'
import { RESOURCE_CATEGORIES, ORG_COLORS } from '../../utils/constants'
import API from '../../utils/api'
import { useAuth } from '../auth/authcontext'
import { useState } from 'react'

export default function TwitCard({ twit }) {
  const { user } = useAuth()
  const [likes, setLikes] = useState(twit.likes?.length || 0)
  const [liked, setLiked] = useState(twit.likes?.includes(user?._id))

  const cat = RESOURCE_CATEGORIES.find((c) => c.id === twit.resourceCategory)

  const handleLike = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      const res = await API.put(`/twits/${twit._id}/like`)
      setLikes(res.data.likes)
      setLiked((prev) => !prev)
    } catch {}
  }

  const statusColors = {
    open: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
    matched: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    closed: 'text-stone-500 bg-stone-500/10 border-stone-500/30',
  }

  const typeStyle = twit.type === 'offer'
    ? 'text-sky-400 bg-sky-400/10 border-sky-400/30'
    : 'text-violet-400 bg-violet-400/10 border-violet-400/30'

  return (
    <Link
      to={`/twit/${twit._id}`}
      className="block bg-stone-900 border border-stone-800 rounded-2xl p-5 hover:border-amber-400/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-400/5 group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <Link
            to={`/profile/${twit.author?._id}`}
            onClick={(e) => e.stopPropagation()}
            className="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center text-sm font-bold text-amber-400 border border-stone-700 hover:border-amber-400 hover:scale-110 transition-all shrink-0"
          >
            {twit.author?.name?.charAt(0).toUpperCase()}
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-stone-200">{twit.author?.name}</span>
              {twit.author?.trusted && <span title="Trusted" className="animate-pulse">✅</span>}
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full border ${ORG_COLORS[twit.author?.orgType] || ''}`}>
              {twit.author?.orgType}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full border uppercase tracking-wide ${typeStyle}`}>
            {twit.type}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full border ${statusColors[twit.status]}`}>
            {twit.status}
          </span>
        </div>
      </div>

      {/* Category + Title */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg group-hover:animate-float">{cat?.icon}</span>
        <span className="text-xs text-stone-500 font-medium">{twit.resourceCategory}</span>
      </div>
      <h3 className="font-display font-bold text-stone-100 text-base mb-2 group-hover:text-amber-400 transition-colors duration-300 line-clamp-2">
        {twit.title}
      </h3>
      <p className="text-sm text-stone-400 line-clamp-2 mb-4">{twit.description}</p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-stone-800">
        {twit.location
          ? <span className="text-xs text-stone-600">📍 {twit.location}</span>
          : <span />
        }
        <div className="flex items-center gap-3 ml-auto">
          <span className="text-xs text-stone-600">💬 {twit.comments?.length || 0}</span>
          <button
            onClick={handleLike}
            className={`text-xs flex items-center gap-1 transition-all hover:scale-110 ${liked ? 'text-rose-400' : 'text-stone-600 hover:text-rose-400'}`}
          >
            {liked ? '♥' : '♡'} {likes}
          </button>
        </div>
      </div>
    </Link>
  )
}
