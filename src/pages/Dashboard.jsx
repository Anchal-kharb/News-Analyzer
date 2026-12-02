import { Link } from 'react-router-dom'
import { ArrowRight, Network, FileText, Sparkles, GraduationCap, Calendar, Layers } from 'lucide-react'
import FilterPanel from '../components/FilterPanel'
import NewsCard from '../components/NewsCard'
import { NEWS } from '../data/news'

const FEATURES = [
  {
    icon: Network,
    title: 'AI Knowledge Roadmap',
    desc: 'See how each news event connects to concepts, organisations, policies and prior events — an interactive graph that reveals the full story.',
    to: '/knowledge-map',
    cta: 'Open the map',
  },
  {
    icon: FileText,
    title: 'Exam-Ready News Cards',
    desc: 'Every article is distilled into a clean card with summary, importance, facts, key points, references and tags.',
    to: '/explore',
    cta: 'Browse cards',
  },
  {
    icon: GraduationCap,
    title: 'Exam Insights Engine',
    desc: 'Prelims facts, Mains analysis, static GK links, definitions, MCQs and descriptive questions — tuned to your target exam.',
    to: '/preparation',
    cta: 'Start preparing',
  },
]

const STEPS = [
  { n: '01', title: 'Select sources & dates', desc: 'Pick newspapers, a date range, exam target and categories.' },
  { n: '02', title: 'AI analyses articles', desc: 'Summaries, key points, references and relationships are extracted.' },
  { n: '03', title: 'Explore the knowledge map', desc: 'Navigate the connected graph and generate exam insights.' },
]

export default function Dashboard() {
  const featured = NEWS.slice(0, 6)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-paper">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgb(var(--nm-grid)) 1px, transparent 0)',
            backgroundSize: '28px 28px',
            maskImage: 'linear-gradient(to bottom, rgb(var(--nm-paper)), transparent 75%)',
          }}
        />
        <div className="container-page relative py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="chip mx-auto mb-5 animate-fade-in">
              <Sparkles className="h-3.5 w-3.5" />
              AI-powered current affairs intelligence
            </span>
            <h1 className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-ink animate-fade-up sm:text-5xl lg:text-6xl">
              Understand the News.
              <br />
              <span className="hero-accent text-charcoal">Connect the Knowledge.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-smoke animate-fade-up sm:text-lg" style={{ animationDelay: '120ms' }}>
              Turn everyday newspaper reading into exam-ready knowledge with AI-powered current
              affairs mapping — for UPSC, SSC, Banking, State PCS and beyond.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 animate-fade-up sm:flex-row" style={{ animationDelay: '200ms' }}>
              <Link to="/explore" className="btn-primary px-6 py-3.5 text-base">
                Start Exploring
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/knowledge-map" className="btn-ghost px-6 py-3.5 text-base">
                <Network className="h-4 w-4" />
                View Knowledge Map
              </Link>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: 'News articles', value: `${NEWS.length}+` },
              { label: 'Newspapers', value: '6' },
              { label: 'Exam tracks', value: '7' },
              { label: 'Graph nodes', value: '40+' },
            ].map((s, i) => (
              <div key={s.label} className="card p-4 text-center animate-fade-up" style={{ animationDelay: `${260 + i * 60}ms` }}>
                <div className="font-serif text-2xl font-semibold text-ink">{s.value}</div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-mist">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter panel */}
      <section className="container-page -mt-8 sm:-mt-10 relative z-10">
        <FilterPanel />
      </section>

      {/* How it works */}
      <section className="container-page py-16">
        <div className="mb-10 text-center">
          <p className="label-text mb-2">How it works</p>
          <h2 className="section-title">From headline to connected knowledge</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.n} className="card card-hover p-6 animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="font-serif text-3xl font-bold text-mist/40">{s.n}</div>
              <h3 className="mt-3 text-base font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-sm text-smoke">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured cards */}
      <section className="container-page pb-16">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="label-text mb-1">Latest analysis</p>
            <h2 className="section-title">Featured news cards</h2>
          </div>
          <Link to="/explore" className="hidden text-sm font-medium text-ink hover:text-charcoal sm:inline-flex sm:items-center sm:gap-1">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((n, i) => (
            <NewsCard key={n.id} article={n} index={i} />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-line bg-offwhite">
        <div className="container-page py-16">
          <div className="mb-10 text-center">
            <p className="label-text mb-2">Why News Analyzer</p>
            <h2 className="section-title">A research dashboard for current affairs</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {FEATURES.map((f, i) => {
              const Icon = f.icon
              return (
                <div key={f.title} className="card card-hover flex flex-col p-6 animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-paper">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-ink">{f.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm text-smoke">{f.desc}</p>
                  <Link to={f.to} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-charcoal">
                    {f.cta} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Daily / weekly CTA */}
      <section className="container-page py-16">
        <div className="grid gap-5 md:grid-cols-2">
          <Link to="/daily" className="card card-hover group flex items-center gap-5 p-6">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-ink text-paper">
              <Calendar className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold text-ink">Daily Current Affairs</h3>
              <p className="mt-1 text-sm text-smoke">Date-wise news, newspaper filtering, important news of the day and daily revision points.</p>
            </div>
            <ArrowRight className="h-5 w-5 text-mist transition-transform group-hover:translate-x-1 group-hover:text-ink" />
          </Link>
          <Link to="/weekly" className="card card-hover group flex items-center gap-5 p-6">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-ink text-paper">
              <Layers className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold text-ink">Weekly Digest</h3>
              <p className="mt-1 text-sm text-smoke">Weekly summaries, connected topics, a weekly knowledge roadmap and a practice quiz.</p>
            </div>
            <ArrowRight className="h-5 w-5 text-mist transition-transform group-hover:translate-x-1 group-hover:text-ink" />
          </Link>
        </div>
      </section>
    </div>
  )
}
