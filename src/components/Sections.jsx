import { useState } from 'react'
import * as Icons from 'lucide-react'
import { ArrowRight, BookOpen, ChevronDown, Clock, Download, FileText, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { semesters, courses, notes, features, reviews, faqs } from '../data'

function Head({ title, text, link }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div><h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>{text && <p className="sub mt-2 max-w-xl text-sm sm:text-base">{text}</p>}</div>
      {link && <Link to={({ 'View all courses': '/courses', 'Open notes library': '/notes' })[link] || '#'} className="hidden shrink-0 items-center gap-1 text-sm font-medium text-brand sm:inline-flex">{link} <ArrowRight size={14} /></Link>}
    </div>
  )
}
const Sec = ({ id, children, tint }) => (
  <section id={id} className={tint ? 'border-y border-line bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40 md:py-20' : 'py-16 md:py-20'}><div className="wrap">{children}</div></section>
)

export function Trusted() {
  const s = [['10,000+', 'Students learning'], ['6', 'Semesters covered'], ['120+', 'Notes & papers'], ['4.8/5', 'Average course rating']]
  return (
    <section className="border-y border-line bg-white dark:border-slate-800 dark:bg-slate-900/40">
      <div className="wrap grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
        {s.map(([a, b]) => <div key={b}><p className="text-2xl font-bold">{a}</p><p className="sub text-sm">{b}</p></div>)}
      </div>
    </section>
  )
}

export function Semesters() {
  return (
    <Sec id="semesters">
      <Head title="Browse by semester" text="Choose your semester to see its subjects, courses and notes." link="All semesters" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {semesters.map((s) => (
          <a href="#" key={s.n} className="card group p-4 transition-colors hover:border-brand/60">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-100 text-lg font-bold dark:bg-slate-800">{s.n}</span>
              <div><p className="text-xs sub">Semester {s.n}</p><p className="font-semibold leading-tight">{s.name}</p></div>
            </div>
            <div className="sub mt-4 flex gap-4 text-xs"><span>{s.subjects} subjects</span><span>{s.courses} courses</span><span>Notes available</span></div>
            <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand">Explore semester <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" /></p>
          </a>
        ))}
      </div>
    </Sec>
  )
}

export function Courses() {
  return (
    <Sec id="courses" tint>
      <Head title="Popular courses" text="Complete video courses mapped to your syllabus." link="View all courses" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {courses.map((c, i) => (
          <article key={c.t} className="card flex flex-col overflow-hidden">
            <div className="relative grid h-28 place-items-center bg-ink text-white dark:bg-slate-800"><BookOpen size={26} />
              <span className="absolute left-2.5 top-2.5 rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-ink">{c.tag}</span>
            </div>
            <div className="flex flex-1 flex-col p-3.5">
              <p className="text-xs sub">Sem {c.sem} · {c.sub}</p>
              <h3 className="mt-1 text-sm font-semibold leading-snug">{c.t}</h3>
              <p className="sub mt-1 text-xs">{c.by}</p>
              <div className="sub mt-2 flex items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1 text-amber-500"><Star size={12} fill="currentColor" />{c.r}</span>
                <span>{c.l} lectures</span><span className="inline-flex items-center gap-1"><Clock size={12} />{c.h}</span>
              </div>
              <div className="mt-auto flex items-center justify-between pt-4">
                <p><span className="font-semibold">₹{c.p}</span> <s className="sub text-xs">₹{c.o}</s></p>
                <Link to={`/enroll/${i + 1}`} className="btn-primary !px-3 !py-1.5 !text-xs">Enroll Now</Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Sec>
  )
}

export function Notes() {
  return (
    <Sec>
      <Head title="Featured notes" text="Preview, download or bookmark study material for each subject." link="Open notes library" />
      <div className="grid gap-3 sm:grid-cols-2">
        {notes.map((n) => (
          <div key={n.t} className="card flex items-center gap-3 p-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-brand dark:bg-blue-500/10"><FileText size={18} /></span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{n.t}</p><p className="sub text-xs">{n.type} · Sem {n.sem} · {n.pages} pages</p></div>
            <button className="btn-ghost !px-2.5 !py-1.5 !text-xs" aria-label={`Download ${n.t}`}><Download size={14} /></button>
          </div>
        ))}
      </div>
    </Sec>
  )
}

export function Why() {
  return (
    <Sec tint>
      <Head title="Why SS EFFORT?" text="SS EFFORT is not just about passing semesters. It's about becoming skilled, confident and industry-ready." />
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([ic, t, d]) => { const I = Icons[ic]; return (
          <div key={t}><span className="mb-3 grid h-9 w-9 place-items-center rounded-lg border border-line dark:border-slate-700"><I size={17} /></span>
            <h3 className="font-semibold">{t}</h3><p className="sub mt-1 text-sm leading-relaxed">{d}</p></div>
        ) })}
      </div>
    </Sec>
  )
}

export function Testimonials() {
  return (
    <Sec>
      <Head title="What students say" />
      <div className="grid gap-4 md:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.n} className="card flex flex-col p-5">
            <div className="flex text-amber-500">{[...Array(5)].map((_, i) => <Star key={i} size={13} fill="currentColor" />)}</div>
            <blockquote className="mt-3 flex-1 text-sm leading-relaxed">{r.q}</blockquote>
            <figcaption className="mt-4 text-sm"><span className="font-medium">{r.n}</span><span className="sub block text-xs">{r.c}</span></figcaption>
          </figure>
        ))}
      </div>
    </Sec>
  )
}

export function Faq() {
  const [o, setO] = useState(0)
  return (
    <Sec tint>
      <div className="mx-auto max-w-2xl">
        <Head title="Frequently asked questions" />
        <div className="card divide-y divide-line dark:divide-slate-800">
          {faqs.map(([q, a], i) => (
            <div key={q}>
              <button onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i} className="flex w-full items-center justify-between gap-4 p-4 text-left text-sm font-medium">
                {q}<ChevronDown size={16} className={`shrink-0 transition-transform ${o === i ? 'rotate-180' : ''}`} />
              </button>
              {o === i && <p className="sub px-4 pb-4 text-sm leading-relaxed">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </Sec>
  )
}

export function CtaBanner() {
  return (
    <section className="wrap py-16 md:py-20">
      <div className="rounded-2xl bg-ink px-6 py-12 text-center text-white dark:border dark:border-slate-800 dark:bg-slate-900 sm:px-12">
        <h2 className="mx-auto max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">Start with your semester today.</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-slate-300">Create a free account to get notes, track progress and take your first practice test.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="#" className="btn bg-white !px-5 !py-2.5 text-ink hover:bg-slate-100">Get Started</a>
          <Link to="/courses" className="btn border border-white/25 !px-5 !py-2.5 hover:bg-white/10">Explore Courses</Link>
        </div>
      </div>
    </section>
  )
}
