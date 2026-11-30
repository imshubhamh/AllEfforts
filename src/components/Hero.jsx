import { ArrowRight, PlayCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const bars = [40, 65, 50, 80, 60, 90, 70]

function DashboardPreview() {
  return (
    <div className="card relative p-4 shadow-xl shadow-slate-900/5" aria-hidden="true">
      <div className="mb-3 flex items-center justify-between">
        <div><p className="text-xs sub">Welcome back</p><p className="text-sm font-semibold">Aman Singh · CSE, 5th Sem</p></div>
        <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-brand dark:bg-blue-500/10">12 day streak</span>
      </div>
      <div className="rounded-lg border border-line p-3 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-20 place-items-center rounded-md bg-ink text-white dark:bg-slate-700"><PlayCircle size={20} /></div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] sub">Continue learning</p>
            <p className="truncate text-sm font-medium">Software Engineering · Lecture 18</p>
            <div className="mt-1.5 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full w-[64%] rounded-full bg-brand" /></div>
          </div>
          <span className="text-xs font-medium">64%</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[['Courses', '4'], ['Lessons done', '86'], ['Test avg', '78%']].map(([a, b]) => (
          <div key={a} className="rounded-lg border border-line p-2.5 dark:border-slate-800"><p className="text-[11px] sub">{a}</p><p className="text-lg font-semibold">{b}</p></div>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-line p-3 dark:border-slate-800">
        <p className="mb-2 text-xs font-medium">This week</p>
        <div className="flex h-16 items-end gap-2">
          {bars.map((h, i) => <div key={i} style={{ height: `${h}%` }} className={`flex-1 rounded-sm ${i === 5 ? 'bg-brand' : 'bg-slate-200 dark:bg-slate-700'}`} />)}
        </div>
      </div>
      <div className="absolute -bottom-4 -left-4 hidden rounded-lg border border-line bg-white px-3 py-2 text-xs shadow-lg dark:border-slate-700 dark:bg-slate-900 sm:block">
        <p className="font-medium">Mock Test 3 · Information Security</p><p className="sub">Tomorrow, 5:00 PM · 40 questions</p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="wrap grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
      <div>
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs sub dark:border-slate-800 dark:bg-slate-900">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />Built for Polytechnic CSE & IT, BTEUP / UPBTE
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">Your Polytechnic Journey. One Powerful Platform.</h1>
        <p className="sub mt-5 max-w-[34rem] text-base leading-relaxed sm:text-lg">Learn smarter, prepare better, and build industry-ready skills with structured courses, notes, and practical learning resources designed for Polytechnic CSE & IT students.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/courses" className="btn-brand !px-5 !py-2.5">Explore Courses <ArrowRight size={16} /></Link>
          <a href="#semesters" className="btn-ghost !px-5 !py-2.5">Start Learning</a>
        </div>
        <p className="sub mt-6 text-xs">Free notes for every semester. No card needed to begin.</p>
      </div>
      <DashboardPreview />
    </section>
  )
}
