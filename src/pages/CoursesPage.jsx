import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Search, SearchX, SlidersHorizontal } from 'lucide-react'
import CourseCard from '../components/CourseCard'
import { allCourses, subjects } from '../coursesData'

const PER = 8
const initial = { q: '', sem: 'All', br: 'All', sub: 'All', price: 'All', sort: 'Popular' }
const priceOk = { All: () => true, 'Under ₹400': (p) => p < 400, '₹400 – ₹600': (p) => p >= 400 && p <= 600, 'Above ₹600': (p) => p > 600 }
const sorters = { Popular: (a, b) => b.n - a.n, Newest: (a, b) => b.id - a.id, 'Price: low to high': (a, b) => a.p - b.p }

function Select({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="sub mb-1.5 block text-xs font-medium">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border border-line bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  )
}

export default function CoursesPage() {
  const [f, setF] = useState(initial)
  const [page, setPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)
  const set = (k) => (v) => { setF((p) => ({ ...p, [k]: v })); setPage(1) }

  const list = useMemo(() => allCourses
    .filter((c) => (f.q === '' || (c.t + c.sub).toLowerCase().includes(f.q.toLowerCase()))
      && (f.sem === 'All' || c.sem === +f.sem.replace('Semester ', ''))
      && (f.br === 'All' || c.br === 'Both' || c.br === f.br)
      && (f.sub === 'All' || c.sub === f.sub)
      && priceOk[f.price](c.p))
    .sort(sorters[f.sort]), [f])

  const pages = Math.max(1, Math.ceil(list.length / PER))
  const shown = list.slice((page - 1) * PER, page * PER)
  const dirty = JSON.stringify({ ...f, sort: 0 }) !== JSON.stringify({ ...initial, sort: 0 })

  return (
    <main>
      <section className="border-b border-line bg-white dark:border-slate-800 dark:bg-slate-900/40">
        <div className="wrap py-10 md:py-14">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Courses</h1>
          <p className="sub mt-2 max-w-xl text-sm sm:text-base">Video courses for every Polytechnic CSE and IT semester. Filter by semester, branch or subject to find yours.</p>
          <div className="relative mt-6 max-w-xl">
            <Search size={16} className="sub absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input value={f.q} onChange={(e) => set('q')(e.target.value)} type="search" placeholder="Search courses or subjects"
              className="w-full rounded-lg border border-line bg-white py-2.5 pl-10 pr-3 text-sm dark:border-slate-700 dark:bg-slate-900" aria-label="Search courses" />
          </div>
        </div>
      </section>

      <div className="wrap grid gap-8 py-8 lg:grid-cols-[220px_1fr]">
        <aside className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
          <div className="card space-y-4 p-4 lg:sticky lg:top-20">
            <Select label="Semester" value={f.sem} onChange={set('sem')} options={['All', ...[1, 2, 3, 4, 5, 6].map((n) => `Semester ${n}`)]} />
            <Select label="Branch" value={f.br} onChange={set('br')} options={['All', 'CSE', 'IT']} />
            <Select label="Subject" value={f.sub} onChange={set('sub')} options={['All', ...subjects]} />
            <Select label="Price" value={f.price} onChange={set('price')} options={Object.keys(priceOk)} />
            {dirty && <button onClick={() => { setF({ ...initial, sort: f.sort }); setPage(1) }} className="text-sm font-medium text-brand">Clear filters</button>}
          </div>
        </aside>

        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="sub text-sm" aria-live="polite">{list.length} {list.length === 1 ? 'course' : 'courses'}</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowFilters(!showFilters)} className="btn-ghost lg:hidden" aria-expanded={showFilters}><SlidersHorizontal size={14} />Filters</button>
              <select value={f.sort} onChange={(e) => set('sort')(e.target.value)} aria-label="Sort courses" className="rounded-lg border border-line bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900">
                {Object.keys(sorters).map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {shown.length === 0 ? (
            <div className="card grid place-items-center px-6 py-16 text-center">
              <SearchX size={28} className="sub" />
              <h2 className="mt-3 font-semibold">No courses match these filters</h2>
              <p className="sub mt-1 text-sm">Try another semester or subject, or clear your filters.</p>
              <button onClick={() => { setF(initial); setPage(1) }} className="btn-primary mt-5">Clear filters</button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{shown.map((c) => <CourseCard key={c.id} c={c} />)}</div>
          )}

          {pages > 1 && (
            <nav className="mt-8 flex items-center justify-center gap-1" aria-label="Pagination">
              <button disabled={page === 1} onClick={() => setPage(page - 1)} className="btn-ghost !px-2.5 disabled:opacity-40" aria-label="Previous page"><ChevronLeft size={14} /></button>
              {Array.from({ length: pages }, (_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} aria-current={page === i + 1 ? 'page' : undefined}
                  className={`h-9 w-9 rounded-lg text-sm ${page === i + 1 ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'sub hover:bg-slate-100 dark:hover:bg-slate-800'}`}>{i + 1}</button>
              ))}
              <button disabled={page === pages} onClick={() => setPage(page + 1)} className="btn-ghost !px-2.5 disabled:opacity-40" aria-label="Next page"><ChevronRight size={14} /></button>
            </nav>
          )}
        </section>
      </div>
    </main>
  )
}
