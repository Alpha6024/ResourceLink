import { Link } from 'react-router-dom'
import { RESOURCE_CATEGORIES } from '../../utils/constants'

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-950 overflow-hidden">

      {/* Hero */}
      <section className="relative max-w-6xl mx-auto px-4 pt-20 sm:pt-24 pb-16 sm:pb-20 text-center">
        <div className="absolute top-10 left-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-amber-400/8 rounded-full blur-3xl pointer-events-none animate-blob" />
        <div className="absolute top-32 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none animate-blob delay-400" />

        <div className="relative">
          <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest text-amber-400 border border-amber-400/30 rounded-full mb-5 uppercase animate-slide-down">
            SDG 17 · Partnerships for Goals
          </span>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-stone-100 leading-tight mb-5 animate-slide-up delay-100">
            Share Resources.<br />
            <span className="text-amber-400">Build Impact.</span>
          </h1>
          <p className="text-stone-400 text-base sm:text-lg max-w-2xl mx-auto mb-8 animate-slide-up delay-200 px-2">
            A platform where NGOs, schools, startups & institutions share unused resources —
            empty classrooms, spare laptops, expert hours — and find perfect matches.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-slide-up delay-300">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-3 font-bold text-stone-950 bg-amber-400 rounded-full hover:bg-amber-300 transition-all hover:scale-105 shadow-lg shadow-amber-400/20 animate-pulse-glow text-center"
            >
              Start Twitting
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-3 font-semibold text-stone-300 border border-stone-700 rounded-full hover:border-amber-400/50 hover:text-amber-400 transition-all text-center"
            >
              Explore Feed
            </Link>
          </div>
        </div>

        <div className="absolute top-16 left-8 text-3xl opacity-20 animate-float delay-200 hidden lg:block">🌍</div>
        <div className="absolute top-32 right-12 text-2xl opacity-20 animate-float delay-500 hidden lg:block">✨</div>
        <div className="absolute bottom-8 left-16 text-2xl opacity-15 animate-float delay-700 hidden lg:block">🤝</div>
      </section>

      {/* SDG 17 Focus Banner */}
      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-amber-400/5 border border-amber-400/20 rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4 animate-fade-in delay-300">
          <div className="w-14 h-14 rounded-2xl bg-amber-400 flex items-center justify-center text-stone-950 font-black text-lg shrink-0 animate-pulse-glow">
            17
          </div>
          <div className="text-center sm:text-left">
            <p className="font-bold text-amber-400 text-sm">Focused on UN SDG 17</p>
            <p className="text-stone-400 text-sm mt-0.5">
              Every resource shared here strengthens partnerships and advances the Global Goals through collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="grid grid-cols-3 gap-3 sm:gap-4 animate-fade-in delay-400">
          {[
            { val: '500+', label: 'Organizations' },
            { val: '2,400+', label: 'Resources Shared' },
            { val: '100%', label: 'SDG 17 Aligned' },
          ].map((s) => (
            <div key={s.label} className="bg-stone-900/60 border border-stone-800 rounded-2xl p-4 sm:p-5 text-center hover:border-amber-400/30 transition-all hover:-translate-y-1">
              <div className="font-display text-2xl sm:text-3xl font-black text-amber-400">{s.val}</div>
              <div className="text-xs text-stone-500 mt-1 font-medium leading-tight">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Resource Categories */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-stone-300 mb-6 text-center animate-fade-in">
          What can you share?
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
          {RESOURCE_CATEGORIES.map((cat, i) => (
            <div
              key={cat.id}
              className="flex flex-col items-center gap-2 p-3 sm:p-4 bg-stone-900 border border-stone-800 rounded-2xl hover:border-amber-400/50 transition-all hover:scale-105 hover:-translate-y-1 cursor-pointer animate-scale-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <span className="text-2xl sm:text-3xl animate-float" style={{ animationDelay: `${i * 300}ms` }}>{cat.icon}</span>
              <span className="text-xs text-stone-400 font-medium text-center">{cat.id}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-stone-300 mb-8 text-center animate-fade-in">How it works</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8">
          {[
            { step: '01', title: 'Post a Twit', desc: 'Offer a resource you have or request something you need. Set availability and location.', icon: '📢' },
            { step: '02', title: 'Get Matched', desc: 'Browse offers & requests. Connect with organizations. Build local partnerships.', icon: '🤝' },
            { step: '03', title: 'Sign Agreement', desc: 'Formalize the exchange with a simple usage agreement, timelines, and terms.', icon: '✍️' },
          ].map((item, i) => (
            <div
              key={item.step}
              className="relative p-5 sm:p-6 bg-stone-900 border border-stone-800 rounded-2xl hover:border-amber-400/40 transition-all hover:-translate-y-1 animate-slide-up"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <span className="absolute -top-3 -left-3 w-8 h-8 bg-amber-400 text-stone-950 rounded-full flex items-center justify-center text-xs font-black shadow-lg shadow-amber-400/30">
                {item.step}
              </span>
              <span className="text-3xl mb-3 block">{item.icon}</span>
              <h3 className="font-display font-bold text-stone-100 mb-2">{item.title}</h3>
              <p className="text-sm text-stone-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 py-12 pb-16">
        <div className="bg-amber-400/5 border border-amber-400/20 rounded-3xl p-8 sm:p-12 text-center animate-scale-in hover:border-amber-400/40 transition-all">
          <h2 className="font-display text-3xl sm:text-4xl font-black text-stone-100 mb-4">
            Ready to make an impact?
          </h2>
          <p className="text-stone-400 mb-8 text-sm sm:text-base">Join institutions already sharing resources for the greater good.</p>
          <Link
            to="/register"
            className="inline-block px-8 sm:px-10 py-3 sm:py-4 font-bold text-stone-950 bg-amber-400 rounded-full hover:bg-amber-300 transition-all hover:scale-105 shadow-xl shadow-amber-400/20 text-base sm:text-lg animate-pulse-glow"
          >
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  )
}
