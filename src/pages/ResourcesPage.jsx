import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Briefcase, Download, FileText, ListChecks, MessageCircle, Map, ScrollText, Search, SearchX, Send, Wrench } from 'lucide-react'
import { rcats, resources } from '../resourcesData'

const icons = { Syllabus: ScrollText, Roadmaps: Map, 'Cheat Sheets': FileText, 'Software & Tools': Wrench, Career: Briefcase }
const tiles = [
  { to: '/notes', Icon: FileText, t: 'Notes library', d: 'Semester-wise notes and papers' },
  { to: '/practice', Icon: ListChecks, t: 'Practice tests', d: 'MCQs, mocks and previous year questions' },
  { to: '/courses', Icon: BookOpen, t: 'Courses', d: 'Structured video courses' },
]

export default function ResourcesPage() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [br, setBr] = useState('CSE')
  const list = useMemo(() => resources.filter((x) => (cat === 'All' || x.cat === cat) && (x.t + x.d).toLowerCase().includes(q.toLowerCase())), [q, cat])

  return (
    <main>
      <section className="border-b border-line bg-white dark:border-slate-800 dark:bg-slate-900/40">
        <div className="wrap py-10 md:py-14">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Resources</h1>
          <p className="sub mt-2 max-w-xl text-sm sm:text-base">Syllabus, roadmaps, cheat sheets, setup guides and career material to go with your semester studies.</p>
          <div className="relative mt-6 max-w-xl">
            <Search size={16} className="sub absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search resources" aria-label="Search resources"
              className="w-full rounded-lg border border-line bg-white py-2.5 pl-10 pr-3 text-sm dark:border-slate-700 dark:bg-slate-900" />
          </div>
        </div>
      </section>

      <div className="wrap space-y-12 py-10">
        <section className="grid gap-3 sm:grid-cols-3">
          {tiles.map(({ to, Icon, t, d }) => (
            <Link key={t} to={to} className="card group flex items-center gap-3 p-4 transition-colors hover:border-brand/60">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-slate-100 dark:bg-slate-800"><Icon size={18} /></span>
              <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{t}</p><p className="sub truncate text-xs">{d}</p></div>
              <ArrowRight size={14} className="sub transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </section>

        <section aria-labelledby="syl">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div><h2 id="syl" className="text-xl font-bold tracking-tight">Syllabus by semester</h2><p className="sub mt-1 text-sm">Official BTEUP / UPBTE syllabus PDFs.</p></div>
            <div className="inline-flex rounded-lg border border-line p-0.5 dark:border-slate-700" role="group" aria-label="Branch">
              {['CSE', 'IT'].map((b) => <button key={b} onClick={() => setBr(b)} aria-pressed={br === b} className={`rounded-md px-3.5 py-1 text-sm ${br === b ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'sub'}`}>{b}</button>)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <a key={n} href="#" className="card flex items-center justify-between p-3.5 text-sm transition-colors hover:border-brand/60">
                <span><span className="font-semibold">Semester {n}</span><span className="sub block text-xs">{br} syllabus</span></span><Download size={14} className="sub" />
              </a>
            ))}
          </div>
        </section>

        <section aria-labelledby="lib">
          <h2 id="lib" className="mb-4 text-xl font-bold tracking-tight">Resource library</h2>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1" role="tablist" aria-label="Resource categories">
            {['All', ...rcats].map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${cat === c ? 'border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-ink' : 'border-line bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800'}`}>{c}</button>
            ))}
          </div>
          {list.length === 0 ? (
            <div className="card mt-5 grid place-items-center px-6 py-14 text-center">
              <SearchX size={28} className="sub" />
              <h3 className="mt-3 font-semibold">No resources match your search</h3>
              <p className="sub mt-1 text-sm">Try a different word or pick another category.</p>
              <button onClick={() => { setQ(''); setCat('All') }} className="btn-primary mt-5">Clear search</button>
            </div>
          ) : (
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((x) => { const Icon = icons[x.cat]; return (
                <article key={x.id} className="card flex flex-col p-4">
                  <div className="flex items-center justify-between"><span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-brand dark:bg-blue-500/10"><Icon size={17} /></span><span className="sub text-xs">{x.cat} · {x.fmt}</span></div>
                  <h3 className="mt-3 text-sm font-semibold leading-snug">{x.t}</h3>
                  <p className="sub mt-1 flex-1 text-xs leading-relaxed">{x.d}</p>
                  <a href="#" className="btn-ghost mt-4 !py-1.5 !text-xs">{x.fmt === 'Guide' ? 'Read guide' : 'Download'}</a>
                </article>
              ) })}
            </div>
          )}
        </section>

        <section className="card grid gap-5 p-6 md:grid-cols-[1fr_auto] md:items-center">
          <div><h2 className="text-xl font-bold tracking-tight">Join the student community</h2><p className="sub mt-1 max-w-lg text-sm">Ask doubts, get exam updates and share resources with other Polytechnic CSE and IT students.</p></div>
          <div className="flex flex-wrap gap-2">
            <a href="#" className="btn-brand"><Send size={14} />Telegram</a>
            <a href="#" className="btn-ghost"><MessageCircle size={14} />WhatsApp</a>
          </div>
        </section>
      </div>
    </main>
  )
}
