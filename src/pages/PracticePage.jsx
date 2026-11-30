import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Clock, Flag, ListChecks, Minus, RotateCcw, SearchX, X } from 'lucide-react'
import { bank, tests, testSubjects, types } from '../practiceData'

const fmt = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`
const diffCls = { Easy: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400', Medium: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400', Hard: 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400' }
const Diff = ({ d }) => <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${diffCls[d]}`}>{d}</span>
const sel = 'rounded-lg border border-line bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900'

function List({ onPick }) {
  const [f, setF] = useState({ type: 'All', sem: 'All', sub: 'All' })
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value ?? e }))
  const list = useMemo(() => tests.filter((x) => (f.type === 'All' || x.type === f.type) && (f.sem === 'All' || x.sem === +f.sem.slice(-1)) && (f.sub === 'All' || x.sub === f.sub)), [f])
  return (
    <>
      <section className="border-b border-line bg-white dark:border-slate-800 dark:bg-slate-900/40">
        <div className="wrap py-10 md:py-14">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Practice & test series</h1>
          <p className="sub mt-2 max-w-xl text-sm sm:text-base">Subject-wise MCQs, unit tests, mock exams and previous year questions. Every attempt ends with a score analysis.</p>
        </div>
      </section>
      <div className="wrap py-8">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1" role="tablist" aria-label="Test types">
          {['All', ...types].map((c) => (
            <button key={c} role="tab" aria-selected={f.type === c} onClick={() => setF((p) => ({ ...p, type: c }))}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${f.type === c ? 'border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-ink' : 'border-line bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800'}`}>{c}</button>
          ))}
        </div>
        <div className="my-5 flex flex-wrap items-center gap-2">
          <select aria-label="Semester" value={f.sem} onChange={set('sem')} className={sel}>{['All', ...[1, 2, 3, 4, 5, 6].map((n) => `Semester ${n}`)].map((o) => <option key={o}>{o}</option>)}</select>
          <select aria-label="Subject" value={f.sub} onChange={set('sub')} className={sel}>{['All', ...testSubjects].map((o) => <option key={o}>{o}</option>)}</select>
          <p className="sub ml-auto text-sm" aria-live="polite">{list.length} {list.length === 1 ? 'test' : 'tests'}</p>
        </div>
        {list.length === 0 ? (
          <div className="card grid place-items-center px-6 py-16 text-center">
            <SearchX size={28} className="sub" />
            <h2 className="mt-3 font-semibold">No tests match these filters</h2>
            <p className="sub mt-1 text-sm">Try another semester, subject or test type.</p>
            <button onClick={() => setF({ type: 'All', sem: 'All', sub: 'All' })} className="btn-primary mt-5">Clear filters</button>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((x) => (
              <article key={x.id} className="card flex flex-col p-4">
                <div className="flex items-start justify-between gap-2"><p className="sub text-xs">{x.type} · Sem {x.sem}</p><Diff d={x.diff} /></div>
                <h3 className="mt-2 text-sm font-semibold leading-snug">{x.name}</h3>
                <p className="sub mt-1 text-xs">{x.sub}</p>
                <div className="sub mt-3 flex gap-4 text-xs"><span className="inline-flex items-center gap-1"><ListChecks size={13} />{x.q} questions</span><span className="inline-flex items-center gap-1"><Clock size={13} />{x.mins} min</span></div>
                <button onClick={() => onPick(x)} className="btn-primary mt-4 !py-1.5 !text-xs">Attempt Test</button>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

function Intro({ t, qs, onStart, onBack }) {
  const rules = ['Each question has one correct answer. There is no negative marking.', 'You can move between questions and change answers until you submit.', 'Use Mark for review to flag a question you want to revisit.', 'The test submits automatically when the timer reaches zero.']
  return (
    <div className="wrap max-w-2xl py-10">
      <button onClick={onBack} className="sub mb-5 inline-flex items-center gap-1.5 text-sm hover:text-ink dark:hover:text-white"><ArrowLeft size={14} />All tests</button>
      <div className="card p-6">
        <div className="flex items-center gap-2"><p className="sub text-xs">{t.type} · Sem {t.sem}</p><Diff d={t.diff} /></div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">{t.name}</h1>
        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          {[['Questions', qs.length], ['Duration', `${t.mins} min`], ['Marks', qs.length]].map(([a, b]) => <div key={a} className="rounded-lg border border-line p-3 dark:border-slate-800"><p className="text-lg font-semibold">{b}</p><p className="sub text-xs">{a}</p></div>)}
        </div>
        <h2 className="mt-6 text-sm font-semibold">Before you begin</h2>
        <ul className="sub mt-2 list-disc space-y-1.5 pl-5 text-sm">{rules.map((r) => <li key={r}>{r}</li>)}</ul>
        <button onClick={onStart} className="btn-brand mt-6 w-full !py-2.5">Start Test</button>
      </div>
    </div>
  )
}

function Runner({ t, qs, onFinish }) {
  const total = t.mins * 60
  const [i, setI] = useState(0)
  const [ans, setAns] = useState({})
  const [flag, setFlag] = useState({})
  const [left, setLeft] = useState(total)
  useEffect(() => { const id = setInterval(() => setLeft((l) => l - 1), 1000); return () => clearInterval(id) }, [])
  useEffect(() => { if (left <= 0) onFinish(ans, total) }, [left])
  const q = qs[i]
  const answered = Object.keys(ans).length
  const nav = 'btn-ghost disabled:opacity-40'
  return (
    <div className="wrap py-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="min-w-0"><p className="truncate text-sm font-semibold">{t.name}</p><p className="sub text-xs">Question {i + 1} of {qs.length}</p></div>
        <p className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold tabular-nums ${left < 60 ? 'border-rose-300 text-rose-600' : 'border-line dark:border-slate-700'}`} role="timer"><Clock size={14} />{fmt(left)}</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_230px]">
        <div className="card p-5">
          <h2 className="text-base font-semibold leading-snug">{q.q}</h2>
          <fieldset className="mt-5 space-y-2.5"><legend className="sr-only">Choose one answer</legend>
            {q.o.map((o, k) => (
              <label key={o} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm transition-colors ${ans[i] === k ? 'border-brand bg-blue-50 dark:bg-blue-500/10' : 'border-line hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'}`}>
                <input type="radio" name={`q${i}`} checked={ans[i] === k} onChange={() => setAns({ ...ans, [i]: k })} className="accent-blue-600" />{o}
              </label>
            ))}
          </fieldset>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button disabled={i === 0} onClick={() => setI(i - 1)} className={nav}><ArrowLeft size={14} />Previous</button>
            <button onClick={() => setFlag({ ...flag, [i]: !flag[i] })} aria-pressed={!!flag[i]} className={`btn-ghost ${flag[i] ? '!border-amber-400 !text-amber-600' : ''}`}><Flag size={14} />Mark for review</button>
            <button disabled={i === qs.length - 1} onClick={() => setI(i + 1)} className={`${nav} ml-auto`}>Next<ArrowRight size={14} /></button>
          </div>
        </div>
        <aside className="card h-fit p-4">
          <p className="text-sm font-semibold">Questions</p>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {qs.map((_, k) => (
              <button key={k} onClick={() => setI(k)} aria-label={`Question ${k + 1}${ans[k] !== undefined ? ', answered' : ''}${flag[k] ? ', marked' : ''}`} aria-current={k === i}
                className={`h-9 rounded-md border text-sm ${ans[k] !== undefined ? 'border-brand bg-brand text-white' : 'border-line dark:border-slate-700'} ${flag[k] ? '!border-amber-400 ring-2 ring-amber-300' : ''} ${k === i ? 'outline outline-2 outline-offset-2 outline-ink dark:outline-white' : ''}`}>{k + 1}</button>
            ))}
          </div>
          <p className="sub mt-3 text-xs">{answered} answered · {qs.length - answered} left</p>
          <button onClick={() => onFinish(ans, total - left)} className="btn-primary mt-4 w-full">Submit Test</button>
        </aside>
      </div>
    </div>
  )
}

function Result({ t, qs, res, onRetry, onBack }) {
  const right = qs.filter((q, i) => res.ans[i] === q.a).length
  const skipped = qs.length - Object.keys(res.ans).length
  const wrong = qs.length - right - skipped
  const pct = Math.round((right / qs.length) * 100)
  const note = pct >= 70 ? 'Strong result. Try a harder test next.' : pct >= 40 ? 'Good start. Review the questions you missed, then retake.' : 'Revise this topic from the notes, then retake the test.'
  return (
    <div className="wrap max-w-3xl py-10">
      <div className="card p-6">
        <p className="sub text-sm">{t.name}</p>
        <div className="mt-2 flex flex-wrap items-end gap-x-4 gap-y-1"><p className="text-5xl font-bold tracking-tight">{right}<span className="sub text-2xl font-medium">/{qs.length}</span></p><p className="pb-1 text-lg font-semibold text-brand">{pct}%</p></div>
        <p className="sub mt-2 text-sm">{note}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[['Correct', right], ['Incorrect', wrong], ['Skipped', skipped], ['Time taken', fmt(res.secs)]].map(([a, b]) => <div key={a} className="rounded-lg border border-line p-3 dark:border-slate-800"><p className="text-lg font-semibold">{b}</p><p className="sub text-xs">{a}</p></div>)}
        </div>
        <div className="mt-5 flex gap-1" aria-hidden="true">{qs.map((q, i) => <div key={i} className={`h-1.5 flex-1 rounded-full ${res.ans[i] === q.a ? 'bg-emerald-500' : res.ans[i] === undefined ? 'bg-slate-300 dark:bg-slate-700' : 'bg-rose-500'}`} />)}</div>
        <div className="mt-6 flex gap-2"><button onClick={onRetry} className="btn-primary"><RotateCcw size={14} />Retake test</button><button onClick={onBack} className="btn-ghost">All tests</button></div>
      </div>
      <h2 className="mb-3 mt-8 font-semibold">Answer review</h2>
      <div className="space-y-3">
        {qs.map((q, i) => {
          const a = res.ans[i]; const ok = a === q.a; const Ic = ok ? Check : a === undefined ? Minus : X
          return (
            <div key={i} className="card p-4">
              <div className="flex gap-3">
                <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${ok ? 'bg-emerald-500' : a === undefined ? 'bg-slate-400' : 'bg-rose-500'}`}><Ic size={13} /></span>
                <div className="text-sm">
                  <p className="font-medium">{i + 1}. {q.q}</p>
                  <p className="sub mt-1.5">Your answer: {a === undefined ? 'Not answered' : q.o[a]}</p>
                  {!ok && <p className="mt-0.5 text-emerald-700 dark:text-emerald-400">Correct answer: {q.o[q.a]}</p>}
                  <p className="sub mt-1.5 text-xs leading-relaxed">{q.e}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function PracticePage() {
  const [s, setS] = useState({ stage: 'list' })
  const qs = s.t ? bank.slice(0, s.t.q) : []
  const go = (v) => { setS(v); window.scrollTo(0, 0) }
  return (
    <main>
      {s.stage === 'list' && <List onPick={(t) => go({ stage: 'intro', t })} />}
      {s.stage === 'intro' && <Intro t={s.t} qs={qs} onStart={() => go({ ...s, stage: 'test' })} onBack={() => go({ stage: 'list' })} />}
      {s.stage === 'test' && <Runner key={s.t.id + 'run'} t={s.t} qs={qs} onFinish={(ans, secs) => go({ ...s, stage: 'result', res: { ans, secs } })} />}
      {s.stage === 'result' && <Result t={s.t} qs={qs} res={s.res} onRetry={() => go({ stage: 'intro', t: s.t })} onBack={() => go({ stage: 'list' })} />}
    </main>
  )
}
