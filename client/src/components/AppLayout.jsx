import { NavLink, Link, useNavigate } from 'react-router-dom'
import { LayoutDashboard, StickyNote, BookOpen, Timer, User, GraduationCap } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import Avatar from './Avatar.jsx'

const links = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/notes', label: 'Notes', Icon: StickyNote },
  { to: '/subjects', label: 'Subjects', Icon: BookOpen },
  { to: '/timer', label: 'Study Timer', Icon: Timer },
  { to: '/profile', label: 'Profile', Icon: User },
]

function AppLayout({ title, children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    navigate('/', { replace: true }) // go to the Home page first
    logout() // then clear the token and the user
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-page text-ink">
      <aside className="w-full md:w-60 md:shrink-0 bg-white border-b md:border-b-0 md:border-r border-slate-200/80 px-4 py-3 md:py-6 md:px-4 md:sticky md:top-0 md:h-screen flex flex-col">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-bold text-xl tracking-tight text-ink hover:text-primary-dark transition-colors duration-150 min-h-11 px-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span
            className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-indigo-600 text-white inline-flex items-center justify-center shadow-sm shrink-0"
            aria-hidden="true"
          >
            <GraduationCap size={18} strokeWidth={2.2} />
          </span>
          StudyMate
        </Link>
        <nav className="mt-2 md:mt-7 flex flex-row md:flex-col gap-1.5 overflow-x-auto pb-1 md:pb-0 -mx-1 px-1">
          {links.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive
                  ? 'relative flex items-center gap-2.5 min-h-11 px-3.5 rounded-xl font-semibold text-primary-dark bg-lavender/90 shadow-xs shrink-0 whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'
                  : 'relative flex items-center gap-2.5 min-h-11 px-3.5 rounded-xl font-medium text-muted hover:text-ink hover:bg-slate-100/80 shrink-0 whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2'
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-primary"
                    />
                  )}
                  <Icon size={20} strokeWidth={isActive ? 2.2 : 1.9} /> {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-7 py-3.5 flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">{title}</h1>
          <div className="flex items-center gap-3">
            <Link
              to="/profile"
              aria-label="Open your profile"
              className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-full transition-transform duration-150 hover:scale-105 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Avatar user={user} size={40} className="ring-2 ring-lavender shadow-xs" />
            </Link>
            <button
              className="inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-ink hover:bg-lavender/50 hover:border-primary/30 hover:text-primary-dark active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </header>
        <div className="flex-1 p-4 sm:p-7 max-w-6xl w-full mx-auto">{children}</div>
      </div>
    </div>
  )
}

export default AppLayout
