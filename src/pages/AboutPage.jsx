import { Link } from 'react-router-dom'
import { BookOpen, Layers, Users, Wallet, Wrench } from 'lucide-react'

const values = [
  [Layers, 'Structured semester-wise learning', 'Every subject, course and note sits under the semester it belongs to, so you always know where to start.'],
  [BookOpen, 'Quality educational content', 'Material written around the BTEUP / UPBTE syllabus and explained in plain language.'],
  [Wrench, 'Practical skill development', 'Lab files, projects and roadmaps that build skills beyond the exam hall.'],
  [Wallet, 'Affordable learning resources', 'Fair pricing for students, with free notes available in every semester.'],
  [Users, 'Student-focused education', 'Doubt support, practice tests and progress tracking built around how students actually study.'],
]
const steps = [
  ['Choose your semester', 'Pick your branch and semester to see only what is relevant to you.'],
  ['Learn and practise', 'Watch lectures, read notes and attempt timed tests for each subject.'],
  ['Track your progress', 'See completed lessons and test scores, and revise the weak areas.'],
]

export default function AboutPage() {
  return (
    <main>
      <section className="border-b border-line bg-white dark:border-slate-800 dark:bg-slate-900/40">
        <div className="wrap py-14 md:py-20">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl sm:leading-[1.08]">A learning platform made for Polytechnic CSE and IT students.</h1>
          <p className="sub mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">SS EFFORT brings semester-wise courses, notes, practice tests and practical resources into one place, so Diploma students can spend less time searching and more time learning.</p>
        </div>
      </section>

      <div className="wrap space-y-16 py-14 md:space-y-20">
        <section className="card p-6 sm:p-10">
          <p className="sub text-sm">Our mission</p>
          <p className="mt-3 max-w-3xl text-xl font-semibold leading-snug tracking-tight sm:text-2xl">SS EFFORT is not just about passing semesters. It's about becoming skilled, confident and industry-ready.</p>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">What we stand for</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([Icon, t, d]) => (
              <div key={t} className="card p-5">
                <span className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-brand dark:bg-blue-500/10"><Icon size={17} /></span>
                <h3 className="font-semibold">{t}</h3><p className="sub mt-1 text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[220px_1fr] md:items-center">
          <div className="card grid aspect-square w-40 place-items-center bg-ink text-5xl font-bold text-white dark:bg-slate-800 md:w-full" role="img" aria-label="Portrait placeholder for Shubham Singh">SS</div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Meet the founder</h2>
            <p className="mt-1 font-medium">Shubham Singh</p><p className="sub text-sm">Founder, SS EFFORT</p>
            <p className="sub mt-4 max-w-2xl text-sm leading-relaxed sm:text-base">SS EFFORT was started with one aim: to make Polytechnic students skilled, confident and industry-ready. Good study material should be organised, affordable and easy to find, and every student should know exactly what to learn next.</p>
          </div>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">How it works</h2>
          <ol className="grid gap-3 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t} className="card p-5">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs font-semibold text-white dark:bg-white dark:text-ink">{i + 1}</span>
                <h3 className="mt-3 font-semibold">{t}</h3><p className="sub mt-1 text-sm leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-2xl bg-ink px-6 py-12 text-center text-white dark:border dark:border-slate-800 dark:bg-slate-900 sm:px-12">
          <h2 className="mx-auto max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">Start with your semester today.</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-slate-300">Browse free notes, try a practice test or pick a course.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/courses" className="btn bg-white !px-5 !py-2.5 text-ink hover:bg-slate-100">Explore Courses</Link>
            <Link to="/notes" className="btn border border-white/25 !px-5 !py-2.5 hover:bg-white/10">Browse Notes</Link>
          </div>
        </section>
      </div>
    </main>
  )
}
