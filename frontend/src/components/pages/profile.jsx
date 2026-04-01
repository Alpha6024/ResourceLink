import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import API from '../../utils/api'
import { useAuth } from '../auth/authcontext'
import TwitCard from '../shared/twitcard'
import { ORG_COLORS } from '../../utils/constants'

function AgreementCard({ ag: initial, isSender, index }) {
  const [open, setOpen] = useState(false)
  const [ag, setAg] = useState(initial)
  const [acting, setActing] = useState(false)

  const statusStyle = {
    active:    'bg-emerald-400/10 text-emerald-400 border-emerald-400/30',
    pending:   'bg-amber-400/10 text-amber-400 border-amber-400/30',
    completed: 'bg-sky-400/10 text-sky-400 border-sky-400/30',
    cancelled: 'bg-stone-700 text-stone-400 border-stone-600',
  }

  const catIcons = { Space: '🏛️', Equipment: '💻', Expertise: '🧠', Funding: '💰', Volunteers: '🤝', Other: '📦' }

  // has the current user already signed?
  const hasSigned = isSender ? ag.requesterSigned : ag.offererSigned
  // can they still act?
  const canAct = ag.status === 'pending'

  const handleSign = async (e) => {
    e.stopPropagation()
    setActing(true)
    try {
      const res = await API.patch(`/agreements/${ag._id}/sign`)
      setAg((prev) => ({ ...prev, ...res.data }))
    } catch {}
    setActing(false)
  }

  const handleCancel = async (e) => {
    e.stopPropagation()
    if (!confirm('Cancel this agreement?')) return
    setActing(true)
    try {
      const res = await API.patch(`/agreements/${ag._id}/cancel`)
      setAg((prev) => ({ ...prev, ...res.data }))
    } catch {}
    setActing(false)
  }

  return (
    <div
      className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden hover:border-stone-700 transition-all animate-slide-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Header row */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 p-4 text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black border ${
            isSender
              ? 'bg-violet-400/10 text-violet-400 border-violet-400/30'
              : 'bg-sky-400/10 text-sky-400 border-sky-400/30'
          }`}>
            {isSender ? '↑' : '↓'}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-stone-200 text-sm truncate">{ag.twit?.title}</p>
            <p className="text-xs text-stone-500 mt-0.5">
              {isSender ? `Sent to ${ag.offerer?.name}` : `Received from ${ag.requester?.name}`}
              {' · '}{ag.offerer?.orgType}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className={`text-xs px-2 py-1 rounded-full font-semibold border ${statusStyle[ag.status] || statusStyle.cancelled}`}>
            {ag.status}
          </span>
          <span className={`text-stone-500 text-xs transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>▼</span>
        </div>
      </button>

      {/* Expanded details */}
      {open && (
        <div className="border-t border-stone-800 p-4 space-y-4 animate-slide-down">
          {/* Resource info */}
          <div className="flex items-center gap-2">
            <span className="text-lg">{catIcons[ag.twit?.resourceCategory] || '📦'}</span>
            <span className="text-xs text-stone-500 uppercase tracking-wider font-medium">{ag.twit?.resourceCategory}</span>
            <span className={`ml-auto text-xs px-2 py-0.5 rounded-full border ${
              ag.twit?.type === 'offer'
                ? 'text-sky-400 bg-sky-400/10 border-sky-400/30'
                : 'text-violet-400 bg-violet-400/10 border-violet-400/30'
            }`}>{ag.twit?.type}</span>
          </div>

          {/* Parties with signed indicators */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-stone-800 rounded-xl p-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-stone-600">Offerer</p>
                <span className={`text-xs font-semibold ${ag.offererSigned ? 'text-emerald-400' : 'text-stone-600'}`}>
                  {ag.offererSigned ? '✓ Signed' : '○ Pending'}
                </span>
              </div>
              <p className="text-sm font-semibold text-stone-200">{ag.offerer?.name}</p>
              <p className="text-xs text-stone-500">{ag.offerer?.orgType}</p>
            </div>
            <div className="bg-stone-800 rounded-xl p-3">
              <div className="flex items-center justify-between mb-1">
                <p className="text-xs text-stone-600">Requester</p>
                <span className={`text-xs font-semibold ${ag.requesterSigned ? 'text-emerald-400' : 'text-stone-600'}`}>
                  {ag.requesterSigned ? '✓ Signed' : '○ Pending'}
                </span>
              </div>
              <p className="text-sm font-semibold text-stone-200">{ag.requester?.name}</p>
              <p className="text-xs text-stone-500">{ag.requester?.orgType}</p>
            </div>
          </div>

          {/* Dates */}
          <div className="flex gap-4 bg-stone-800 rounded-xl p-3 text-sm flex-wrap">
            <div>
              <p className="text-xs text-stone-600 mb-0.5">Start</p>
              <p className="text-stone-300 font-medium">{new Date(ag.startDate).toLocaleDateString()}</p>
            </div>
            <div className="w-px bg-stone-700" />
            <div>
              <p className="text-xs text-stone-600 mb-0.5">End</p>
              <p className="text-stone-300 font-medium">{new Date(ag.endDate).toLocaleDateString()}</p>
            </div>
            <div className="w-px bg-stone-700" />
            <div>
              <p className="text-xs text-stone-600 mb-0.5">Submitted</p>
              <p className="text-stone-300 font-medium">{new Date(ag.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Terms */}
          <div className="bg-stone-800 rounded-xl p-3">
            <p className="text-xs text-stone-600 mb-2 uppercase tracking-wider font-medium">Terms & Conditions</p>
            <p className="text-sm text-stone-300 leading-relaxed whitespace-pre-wrap">{ag.terms}</p>
          </div>

          {/* Action buttons */}
          {canAct && (
            <div className="flex gap-3 pt-1">
              {!hasSigned ? (
                <button
                  onClick={handleSign}
                  disabled={acting}
                  className="flex-1 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl text-sm transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/20 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {acting ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : '✓ Accept Agreement'}
                </button>
              ) : (
                <div className="flex-1 py-2.5 bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 font-semibold rounded-xl text-sm text-center">
                  ✓ You've accepted — waiting for other party
                </div>
              )}
              <button
                onClick={handleCancel}
                disabled={acting}
                className="px-4 py-2.5 text-rose-400 border border-rose-400/30 rounded-xl hover:bg-rose-400/10 text-sm transition-all disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          )}

          {ag.status === 'active' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 py-2.5 px-4 bg-emerald-400/10 border border-emerald-400/30 rounded-xl">
                <span className="text-emerald-400 text-lg">🎉</span>
                <p className="text-sm text-emerald-400 font-semibold">Both parties accepted — Agreement is active!</p>
              </div>
              {/* Contact details — only visible when active */}
              <div className="bg-stone-800 border border-stone-700 rounded-xl p-4">
                <p className="text-xs text-stone-500 uppercase tracking-wider font-medium mb-3">📬 Contact Details</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-stone-900 rounded-xl p-3">
                    <p className="text-xs text-stone-600 mb-1">Offerer</p>
                    <p className="text-sm font-semibold text-stone-200 mb-1">{ag.offerer?.name}</p>
                    <a
                      href={`mailto:${ag.offerer?.email}`}
                      className="text-xs text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1 break-all"
                      onClick={(e) => e.stopPropagation()}
                    >
                      ✉️ {ag.offerer?.email}
                    </a>
                  </div>
                  <div className="bg-stone-900 rounded-xl p-3">
                    <p className="text-xs text-stone-600 mb-1">Requester</p>
                    <p className="text-sm font-semibold text-stone-200 mb-1">{ag.requester?.name}</p>
                    <a
                      href={`mailto:${ag.requester?.email}`}
                      className="text-xs text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1 break-all"
                      onClick={(e) => e.stopPropagation()}
                    >
                      ✉️ {ag.requester?.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {ag.status === 'cancelled' && (
            <div className="py-2.5 px-4 bg-stone-800 border border-stone-700 rounded-xl text-sm text-stone-500 text-center">
              This agreement was cancelled.
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function Profile() {
  const { id } = useParams()
  const { user: me } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [ratingVal, setRatingVal] = useState(0)
  const [rated, setRated] = useState(false)
  const [agreements, setAgreements] = useState([])

  const isMe = me?._id === id

  useEffect(() => {
    setLoading(true)
    Promise.all([
      API.get(`/users/${id}`),
      me ? API.get('/agreements/mine') : Promise.resolve(null),
    ])
      .then(([profileRes, agreeRes]) => {
        setData(profileRes.data)
        if (agreeRes) setAgreements(agreeRes.data)
      })
      .finally(() => setLoading(false))
  }, [id, me?._id])

  const handleRate = async (stars) => {
    setRatingVal(stars)
    try {
      const res = await API.post(`/users/${id}/rate`, { rating: stars })
      setData((prev) => ({
        ...prev,
        user: { ...prev.user, rating: res.data.rating, ratingCount: res.data.ratingCount, trusted: res.data.trusted },
      }))
      setRated(true)
    } catch {}
  }

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-96 gap-4 animate-fade-in">
      <div className="w-10 h-10 rounded-full border-2 border-stone-700 border-t-amber-400 animate-spin" />
      <span className="text-stone-500 text-sm">Loading profile...</span>
    </div>
  )
  if (!data) return null

  const { user, twits } = data

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 py-8 sm:py-10 animate-fade-in">
      {/* Profile Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 sm:p-7 mb-6 sm:mb-8 animate-slide-up hover:border-stone-700 transition-all">
        <div className="flex items-start gap-3 sm:gap-5">
          <div className="w-16 h-16 rounded-full bg-stone-800 border-2 border-stone-700 flex items-center justify-center text-2xl font-black text-amber-400 shrink-0 animate-pulse-glow">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap mb-1">
              <h1 className="font-display text-2xl font-black text-stone-100">{user.name}</h1>
              {user.trusted && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-400 border border-emerald-400/30 font-semibold animate-scale-in">
                  ✅ Trusted Partner
                </span>
              )}
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full border ${ORG_COLORS[user.orgType]}`}>
              {user.orgType}
            </span>
            {user.bio && <p className="text-stone-400 text-sm mt-3">{user.bio}</p>}
          </div>

          {/* Rating Display */}
          <div className="text-right shrink-0">
            <div className="font-display text-2xl font-black text-amber-400">{user.rating?.toFixed(1) || '—'}</div>
            <div className="text-xs text-stone-600">{user.ratingCount} ratings</div>
            <div className="flex gap-0.5 mt-1 justify-end">
              {[1,2,3,4,5].map((s) => (
                <span key={s} className={`text-sm transition-colors ${s <= Math.round(user.rating) ? 'text-amber-400' : 'text-stone-700'}`}>★</span>
              ))}
            </div>
          </div>
        </div>

        {/* Rate this user */}
        {!isMe && !rated && (
          <div className="mt-5 pt-5 border-t border-stone-800 animate-slide-up">
            <p className="text-sm text-stone-500 mb-2">Rate your experience with {user.name.split(' ')[0]}:</p>
            <div className="flex gap-2">
              {[1,2,3,4,5].map((s) => (
                <button
                  key={s}
                  onClick={() => handleRate(s)}
                  className={`text-2xl transition-all hover:scale-125 ${s <= ratingVal ? 'text-amber-400' : 'text-stone-700 hover:text-amber-400/50'}`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>
        )}
        {rated && (
          <div className="mt-4 pt-4 border-t border-stone-800 text-sm text-emerald-400 animate-scale-in">
            ✓ Thanks for your rating!
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
        {[
          { label: 'Twits', val: twits.length },
          { label: 'Offers', val: twits.filter((t) => t.type === 'offer').length },
          { label: 'Requests', val: twits.filter((t) => t.type === 'request').length },
        ].map((s, i) => (
          <div
            key={s.label}
            className="bg-stone-900 border border-stone-800 rounded-xl p-4 text-center hover:border-amber-400/30 hover:-translate-y-1 transition-all animate-scale-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="font-display text-2xl sm:text-3xl font-black text-amber-400">{s.val}</div>
            <div className="text-xs text-stone-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Agreements */}
      {isMe && (
        <div className="mb-8 animate-slide-up delay-200">
          <h2 className="font-display font-bold text-stone-300 mb-4">
            My Agreements
            <span className="ml-2 text-xs font-normal text-stone-600">({agreements.length})</span>
          </h2>
          {agreements.length === 0 ? (
            <div className="text-center py-10 text-stone-600 bg-stone-900 border border-stone-800 rounded-2xl">
              <span className="text-3xl block mb-2">📋</span>
              <p className="text-sm">No agreements yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {agreements.map((ag, i) => {
                const isSender = ag.requester?._id === me._id
                return (
                  <AgreementCard key={ag._id} ag={ag} isSender={isSender} index={i} />
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Twits */}
      <h2 className="font-display font-bold text-stone-300 mb-4 animate-fade-in">
        {isMe ? 'My Twits' : `${user.name.split(' ')[0]}'s Twits`}
      </h2>
      {twits.length === 0 ? (
        <div className="text-center py-16 text-stone-600 animate-fade-in">
          <span className="text-4xl block mb-3 animate-float">📭</span>
          <p>No twits yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {twits.map((twit, i) => (
            <div key={twit._id} className="animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
              <TwitCard twit={{ ...twit, author: user }} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
