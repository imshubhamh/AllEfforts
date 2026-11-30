import { Logo } from './Navbar'

const cols = {
  'Quick Links': ['Home', 'Courses', 'Notes', 'Practice'],
  'Study Resources': ['Semester Notes', 'Previous Papers', 'Syllabus', 'Lab Manuals'],
  'Student Support': ['Contact', 'Telegram Community', 'WhatsApp Community', 'FAQ'],
  'Company': ['About Us', 'Privacy Policy', 'Terms & Conditions', 'Refund Policy'],
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div><Logo /><p className="sub mt-3 max-w-[16rem] text-sm">Becoming skilled, confident and industry-ready, one semester at a time.</p></div>
        {Object.entries(cols).map(([h, ls]) => (
          <div key={h}><p className="mb-3 text-sm font-semibold">{h}</p>
            <ul className="space-y-2">{ls.map((l) => <li key={l}><a href="#" className="sub text-sm hover:text-ink dark:hover:text-white">{l}</a></li>)}</ul></div>
        ))}
      </div>
      <div className="border-t border-line dark:border-slate-800">
        <div className="wrap sub flex flex-wrap items-center justify-between gap-3 py-5 text-xs">
          <p>© {new Date().getFullYear()} SS EFFORT. All rights reserved.</p>
          <div className="flex gap-4"><a href="#">Telegram</a><a href="#">WhatsApp</a><a href="#">YouTube</a><a href="#">Instagram</a></div>
        </div>
      </div>
    </footer>
  )
}
