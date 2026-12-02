import { Link } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'

function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 min-h-[68px] py-2 flex items-center justify-between flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-bold text-xl tracking-tight text-ink hover:text-primary-dark transition-colors duration-150 min-h-11 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span
            className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-indigo-600 text-white inline-flex items-center justify-center shadow-sm shrink-0"
            aria-hidden="true"
          >
            <GraduationCap size={18} strokeWidth={2.2} />
          </span>
          StudyMate
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2 flex-wrap">
          <Link
            to="/"
            className="inline-flex items-center min-h-11 px-3 rounded-xl text-sm sm:text-base font-medium text-muted hover:text-primary-dark hover:bg-lavender/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Home
          </Link>
          <a
            href="#features"
            className="inline-flex items-center min-h-11 px-3 rounded-xl text-sm sm:text-base font-medium text-muted hover:text-primary-dark hover:bg-lavender/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Features
          </a>
          <Link
            to="/auth"
            className="inline-flex items-center min-h-11 px-3 rounded-xl text-sm sm:text-base font-medium text-muted hover:text-primary-dark hover:bg-lavender/50 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Sign In
          </Link>
          <Link
            to="/auth"
            className="inline-flex items-center justify-center min-h-11 px-5 rounded-xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white text-sm sm:text-base font-semibold shadow-sm hover:shadow transition-all duration-150 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
