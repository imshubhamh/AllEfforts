import { useEffect, useMemo, useState } from 'react'
import { Bookmark, Download, Eye, FileText, Search, SearchX, X } from 'lucide-react'
import { cats, notes, noteSubjects } from '../notesData'

const initial = { q: '', cat: 'All', sem: 'All', sub: 'All', saved: false }

function Select({ label, value, onChange, options }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} className="rounded-lg border border-line bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900">
      {options.map((o) => <option key={o} value={o}>{o === 'All' ? `All ${label.toLowerCase()}s` : o}</option>)}
    </select>
  )
}

function Preview({ n, onClose }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/60 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={n.t} onClick={(e) => e.stopPropagation()} className="card w-full max-w-lg overflow-hidden">
        <div className="flex items-start justify-between gap-3 border-b border-line p-4 dark:border-slate-800">
          <div><p className="text-sm font-semibold">{n.t}</p><p className="sub text-xs">{n.cat} · Sem {n.sem} · {n.pages} pages · {n.mb} MB</p></div>
          <button onClick={onClose} className="btn-ghost h-8 w-8 !p-0" aria-label="Close preview"><X size={14} /></button>
        </div>
        <div className="bg-slate-100 p-5 dark:bg-slate-800">
          <div className="mx-auto aspect-[3/4] max-h-72 rounded-md bg-white p-5 shadow-sm dark:bg-slate-900">
            <p className="text-sm font-semibold">{n.sub}</p>
            <div className="mt-3 space-y-2">{[90, 100, 80, 95, 60, 100, 85, 70].map((w, i) => <div key={i} style={{ width: `${w}%` }} className="h-1.5 rounded bg-slate-200 dark:bg-slate-700" />)}</div>
          </div>
          <p className="sub mt-3 text-center text-xs">Page 1 of {n.pages} · sample preview</p>
        </div>
        <div className="flex justify-end gap-2 p-4"><a href="#" className="btn-primary"><Download size={14} />Download PDF</a></div>
      </div>
    </div>
  )
}

export default function NotesPage() {
  const [f, setF] = useState(initial)
  const [saved, setSaved] = useState(() => new Set())
  const [view, setView] = useState(null)
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }))
  const toggle = (id) => setSaved((s) => { const x = new Set(s); x.has(id) ? x.delete(id) : x.add(id); return x })

  const list = useMemo(() => notes.filter((x) =>
    (f.q === '' || (x.t + x.sub).toLowerCase().includes(f.q.toLowerCase()))
    && (f.cat === 'All' || x.cat === f.cat)
    && (f.sem === 'All' || x.sem === +f.sem.replace('Semester ', ''))
    && (f.sub === 'All' || x.sub === f.sub)
    && (!f.saved || saved.has(x.id))), [f, saved])

  return (
    <main>
      <section className="border-b border-line bg-white dark:border-slate-800 dark:bg-slate-900/40">
        <div className="wrap py-10 md:py-14">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Notes & study material</h1>
          <p className="sub mt-2 max-w-xl text-sm sm:text-base">Notes, papers, syllabus and lab files organised by semester and subject. Preview before you download.</p>
          <div className="relative mt-6 max-w-xl">
            <Search size={16} className="sub absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input value={f.q} onChange={(e) => set('q')(e.target.value)} type="search" placeholder="Search notes or subjects" aria-label="Search notes"
              className="w-full rounded-lg border border-line bg-white py-2.5 pl-10 pr-3 text-sm dark:border-slate-700 dark:bg-slate-900" />
          </div>
        </div>
      </section>

      <div className="wrap py-8">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1" role="tablist" aria-label="Note categories">
          {['All', ...cats].map((c) => (
            <button key={c} role="tab" aria-selected={f.cat === c} onClick={() => set('cat')(c)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${f.cat === c ? 'border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-ink' : 'border-line bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800'}`}>{c}</button>
          ))}
        </div>

        <div className="my-5 flex flex-wrap items-center gap-2">
          <Select label="Semester" value={f.sem} onChange={set('sem')} options={['All', ...[1, 2, 3, 4, 5, 6].map((n) => `Semester ${n}`)]} />
          <Select label="Subject" value={f.sub} onChange={set('sub')} options={['All', ...noteSubjects]} />
          <button onClick={() => set('saved')(!f.saved)} aria-pressed={f.saved} className={`btn-ghost ${f.saved ? '!border-brand !text-brand' : ''}`}><Bookmark size={14} />Saved{saved.size ? ` (${saved.size})` : ''}</button>
          <p className="sub ml-auto text-sm" aria-live="polite">{list.length} {list.length === 1 ? 'file' : 'files'}</p>
        </div>

        {list.length === 0 ? (
          <div className="card grid place-items-center px-6 py-16 text-center">
            <SearchX size={28} className="sub" />
            <h2 className="mt-3 font-semibold">{f.saved && saved.size === 0 ? 'No saved notes yet' : 'No notes match these filters'}</h2>
            <p className="sub mt-1 text-sm">{f.saved && saved.size === 0 ? 'Tap the bookmark on any note to keep it here.' : 'Try another semester, subject or category.'}</p>
            <button onClick={() => setF(initial)} className="btn-primary mt-5">Clear filters</button>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((x) => (
              <article key={x.id} className="card flex flex-col p-4">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-brand dark:bg-blue-500/10"><FileText size={18} /></span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold leading-snug">{x.t}</h3>
                    <p className="sub mt-1 text-xs">{x.cat} · Sem {x.sem} · {x.pages} pages · {x.mb} MB</p>
                  </div>
                  <button onClick={() => toggle(x.id)} aria-pressed={saved.has(x.id)} aria-label={saved.has(x.id) ? `Remove bookmark for ${x.t}` : `Bookmark ${x.t}`} className={`rounded-md p-1 ${saved.has(x.id) ? 'text-brand' : 'sub hover:text-ink dark:hover:text-white'}`}>
                    <Bookmark size={16} fill={saved.has(x.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  {x.free && <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">Free</span>}
                  <button onClick={() => setView(x)} className="btn-ghost ml-auto !px-3 !py-1.5 !text-xs"><Eye size={13} />Preview</button>
                  <a href="#" className="btn-primary !px-3 !py-1.5 !text-xs"><Download size={13} />Download</a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      {view && <Preview n={view} onClose={() => setView(null)} />}
    </main>
  )
}
