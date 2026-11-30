import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, Check, Clock, CreditCard, Landmark, Lock, Smartphone } from 'lucide-react'
import { allCourses } from '../coursesData'

const input = 'w-full rounded-lg border bg-white px-3 py-2.5 text-sm dark:bg-slate-900'
const methods = [['UPI', Smartphone, 'Google Pay, PhonePe, Paytm'], ['Card', CreditCard, 'Debit or credit card'], ['Net Banking', Landmark, 'All major banks']]

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error && <span role="alert" className="mt-1 block text-xs text-rose-600">{error}</span>}
    </label>
  )
}

function Checkout({ c }) {
  const [f, setF] = useState({ name: '', email: '', phone: '', college: '', sem: String(c.sem), br: c.br === 'IT' ? 'IT' : 'CSE' })
  const [pay, setPay] = useState('UPI')
  const [code, setCode] = useState('')
  const [coupon, setCoupon] = useState({ ok: false, msg: '' })
  const [terms, setTerms] = useState(false)
  const [err, setErr] = useState({})
  const [status, setStatus] = useState('idle')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const cls = (k) => `${input} ${err[k] ? 'border-rose-400' : 'border-line dark:border-slate-700'}`

  const off = coupon.ok ? Math.round(c.p * 0.1) : 0
  const total = c.p - off

  const applyCoupon = () => setCoupon(code.trim().toUpperCase() === 'SS10' ? { ok: true, msg: '10% coupon applied' } : { ok: false, msg: 'This coupon code is not valid' })

  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (!f.name.trim()) x.name = 'Enter your full name'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email address'
    if (!/^[6-9]\d{9}$/.test(f.phone)) x.phone = 'Enter a valid 10-digit mobile number'
    if (!terms) x.terms = 'Accept the terms to continue'
    setErr(x)
    if (Object.keys(x).length) return
    setStatus('paying')
    setTimeout(() => setStatus('done'), 1200)
  }

  if (status === 'done') {
    return (
      <div className="wrap max-w-lg py-16 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white"><Check size={22} /></span>
        <h1 className="mt-5 text-2xl font-bold tracking-tight">Enrollment confirmed</h1>
        <p className="sub mt-2 text-sm">You are now enrolled in <span className="font-medium text-ink dark:text-white">{c.t}</span>. You can start learning right away.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><Link to="/notes" className="btn-primary">Browse notes</Link><Link to="/courses" className="btn-ghost">Back to courses</Link></div>
      </div>
    )
  }

  return (
    <div className="wrap py-8">
      <Link to="/courses" className="sub mb-5 inline-flex items-center gap-1.5 text-sm hover:text-ink dark:hover:text-white"><ArrowLeft size={14} />Back to courses</Link>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Enroll in course</h1>
      <form onSubmit={submit} noValidate className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="card p-5">
            <h2 className="font-semibold">Your details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={err.name}><input value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name} className={cls('name')} /></Field>
              <Field label="Email" error={err.email}><input type="email" value={f.email} onChange={set('email')} autoComplete="email" aria-invalid={!!err.email} className={cls('email')} /></Field>
              <Field label="Mobile number" error={err.phone}><input inputMode="numeric" maxLength={10} value={f.phone} onChange={set('phone')} autoComplete="tel" aria-invalid={!!err.phone} className={cls('phone')} /></Field>
              <Field label="Polytechnic college (optional)"><input value={f.college} onChange={set('college')} className={cls('college')} /></Field>
              <Field label="Branch"><select value={f.br} onChange={set('br')} className={cls('br')}><option>CSE</option><option>IT</option></select></Field>
              <Field label="Current semester"><select value={f.sem} onChange={set('sem')} className={cls('sem')}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>Semester {n}</option>)}</select></Field>
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-semibold">Payment method</h2>
            <div className="mt-4 space-y-2.5" role="radiogroup" aria-label="Payment method">
              {methods.map(([m, Icon, d]) => (
                <label key={m} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm transition-colors ${pay === m ? 'border-brand bg-blue-50 dark:bg-blue-500/10' : 'border-line hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800'}`}>
                  <input type="radio" name="pay" checked={pay === m} onChange={() => setPay(m)} className="accent-blue-600" />
                  <Icon size={16} /><span className="font-medium">{m}</span><span className="sub text-xs">{d}</span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="card h-fit p-5 lg:sticky lg:top-20">
          <div className="flex gap-3">
            <span className="grid h-14 w-20 shrink-0 place-items-center rounded-md bg-ink text-white dark:bg-slate-800"><BookOpen size={20} /></span>
            <div className="min-w-0"><p className="text-sm font-semibold leading-snug">{c.t}</p><p className="sub mt-1 text-xs">Sem {c.sem} · {c.sub}</p><p className="sub mt-0.5 inline-flex items-center gap-1 text-xs"><Clock size={11} />{c.l} lectures · {c.h}</p></div>
          </div>
          <div className="mt-5 flex gap-2">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Coupon code" aria-label="Coupon code" className={`${input} border-line dark:border-slate-700`} />
            <button type="button" onClick={applyCoupon} className="btn-ghost shrink-0">Apply</button>
          </div>
          {coupon.msg && <p className={`mt-1.5 text-xs ${coupon.ok ? 'text-emerald-600' : 'text-rose-600'}`} role="status">{coupon.msg}</p>}
          <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm dark:border-slate-800">
            <div className="flex justify-between"><dt className="sub">Course price</dt><dd>₹{c.o}</dd></div>
            <div className="flex justify-between"><dt className="sub">Discount</dt><dd className="text-emerald-600">−₹{c.o - c.p}</dd></div>
            {off > 0 && <div className="flex justify-between"><dt className="sub">Coupon</dt><dd className="text-emerald-600">−₹{off}</dd></div>}
            <div className="flex justify-between border-t border-line pt-3 text-base font-semibold dark:border-slate-800"><dt>Total</dt><dd>₹{total}</dd></div>
          </dl>
          <label className="mt-4 flex items-start gap-2 text-xs">
            <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-0.5 accent-blue-600" />
            <span className="sub">I agree to the <a href="#" className="text-brand">Terms & Conditions</a> and <a href="#" className="text-brand">Refund Policy</a>.</span>
          </label>
          {err.terms && <p role="alert" className="mt-1 text-xs text-rose-600">{err.terms}</p>}
          <button type="submit" disabled={status === 'paying'} className="btn-brand mt-4 w-full !py-2.5 disabled:opacity-60"><Lock size={14} />{status === 'paying' ? 'Processing…' : `Pay ₹${total}`}</button>
        </aside>
      </form>
    </div>
  )
}

export default function EnrollPage() {
  const { id } = useParams()
  const c = allCourses.find((x) => x.id === +id)
  return (
    <main>
      {c ? <Checkout key={c.id} c={c} /> : (
        <div className="wrap max-w-md py-20 text-center">
          <h1 className="text-xl font-bold">Course not found</h1>
          <p className="sub mt-2 text-sm">This course may have been removed or the link is incorrect.</p>
          <Link to="/courses" className="btn-primary mt-5">Browse courses</Link>
        </div>
      )}
    </main>
  )
}
