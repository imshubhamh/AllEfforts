import { Link } from 'react-router-dom'
import { BookOpen, Clock, Star } from 'lucide-react'

export default function CourseCard({ c }) {
  const off = Math.round((1 - c.p / c.o) * 100)
  return (
    <article className="card flex flex-col overflow-hidden transition-colors hover:border-brand/60">
      <div className="relative grid h-28 place-items-center bg-ink text-white dark:bg-slate-800">
        <BookOpen size={26} />
        {c.tag && <span className="absolute left-2.5 top-2.5 rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-ink">{c.tag}</span>}
        <span className="absolute right-2.5 top-2.5 rounded-md bg-brand px-2 py-0.5 text-[11px] font-medium">{off}% off</span>
      </div>
      <div className="flex flex-1 flex-col p-3.5">
        <p className="text-xs sub">Sem {c.sem} · {c.sub} · {c.br === 'Both' ? 'CSE / IT' : c.br}</p>
        <h3 className="mt-1 text-sm font-semibold leading-snug">{c.t}</h3>
        <p className="sub mt-1 text-xs">{c.by}</p>
        <div className="sub mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="inline-flex items-center gap-1 text-amber-500"><Star size={12} fill="currentColor" />{c.r}</span>
          <span>{c.l} lectures</span>
          <span className="inline-flex items-center gap-1"><Clock size={12} />{c.h}</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-4">
          <p><span className="font-semibold">₹{c.p}</span> <s className="sub text-xs">₹{c.o}</s></p>
          <Link to={`/enroll/${c.id}`} className="btn-primary !px-3 !py-1.5 !text-xs">Enroll Now</Link>
        </div>
      </div>
    </article>
  )
}
