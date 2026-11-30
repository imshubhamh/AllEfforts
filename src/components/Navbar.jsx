import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data'

const paths = { Home: '/', Courses: '/courses', Notes: '/notes', Practice: '/practice', Resources: '/resources', About: '/about' }

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight" aria-label="SS EFFORT home">
      <span className="grid h-7 w-7 place-items-center rounded-md bg-ink text-xs font-bold text-white dark:bg-white dark:text-ink">SS</span>
      <span> EFFORT</span>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
      <div className="wrap flex h-14 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm md:flex" aria-label="Main">
          {navLinks.map((l) => (
            <NavLink key={l} to={paths[l] || '#'} end={l === 'Home'} className={({ isActive }) => (isActive && paths[l] ? 'font-medium' : 'sub transition-colors hover:text-ink dark:hover:text-white')}>{l}</NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setDark(!dark)} className="btn-ghost h-9 w-9 !p-0" aria-label="Toggle dark mode">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href="#" className="hidden px-2 text-sm font-medium sm:block">Login</a>
          <a href="#" className="btn-primary hidden sm:inline-flex">Get Started</a>
          <button onClick={() => setOpen(!open)} className="btn-ghost h-9 w-9 !p-0 md:hidden" aria-label="Menu" aria-expanded={open}>
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-line bg-white px-5 pb-4 pt-2 dark:border-slate-800 dark:bg-slate-950 md:hidden">
          {navLinks.map((l) => <Link key={l} to={paths[l] || '#'} onClick={() => setOpen(false)} className="block py-2.5 text-sm">{l}</Link>)}
          <div className="mt-2 flex gap-2"><a href="#" className="btn-ghost flex-1">Login</a><a href="#" className="btn-primary flex-1">Get Started</a></div>
        </div>
      )}
    </header>
  )
}
