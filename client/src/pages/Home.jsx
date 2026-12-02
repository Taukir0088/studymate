import { Link } from 'react-router-dom'
import { CalendarCheck, NotebookPen, TrendingUp } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-page text-ink">
      <Navbar />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-lavender/65 via-lavender/25 to-page border-b border-slate-200/60">
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-lavender text-primary-dark text-xs sm:text-sm font-semibold tracking-wide border border-primary/15 shadow-xs">
                Student Study Planner
              </span>
              <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.1]">
                Plan Your Studies. Achieve Your Goals.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-muted leading-relaxed max-w-lg">
                Keep your tasks and notes in one calm place, so you always know what to study next.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/auth"
                  className="inline-flex items-center justify-center min-h-11 px-6 rounded-xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white font-semibold shadow-md shadow-primary/20 hover:shadow-lg transition-all duration-150 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Get Started
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center min-h-11 px-6 rounded-xl bg-white border border-slate-200 hover:border-primary/40 hover:bg-lavender/50 text-primary-dark font-semibold shadow-xs transition-all duration-150 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Explore Features
                </a>
              </div>
            </div>

            <div
              className="lg:col-span-6 rounded-2xl bg-gradient-to-br from-lavender via-indigo-50 to-white p-5 sm:p-6 border border-primary/15 shadow-xl shadow-primary/10"
              aria-hidden="true"
            >
              <div className="flex items-center gap-1.5 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-red-300"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-300"></span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white rounded-xl p-3.5 border border-slate-100 shadow-xs">
                  <small className="text-xs font-medium text-muted">Total</small>
                  <strong className="block text-2xl font-bold text-ink mt-0.5">12</strong>
                </div>
                <div className="bg-white rounded-xl p-3.5 border border-slate-100 shadow-xs">
                  <small className="text-xs font-medium text-muted">Pending</small>
                  <strong className="block text-2xl font-bold text-amber-600 mt-0.5">5</strong>
                </div>
                <div className="bg-white rounded-xl p-3.5 border border-slate-100 shadow-xs">
                  <small className="text-xs font-medium text-muted">Done</small>
                  <strong className="block text-2xl font-bold text-success mt-0.5">7</strong>
                </div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-xs mt-3">
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-indigo-500"
                    style={{ width: '58%' }}
                  ></div>
                </div>
                <div className="mt-4 flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-danger shrink-0"></span>
                  <div className="h-2.5 rounded-full bg-slate-200/80" style={{ width: '70%' }}></div>
                </div>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>
                  <div className="h-2.5 rounded-full bg-slate-200/70" style={{ width: '50%' }}></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section id="features" className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-8">
            Everything for your study routine
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 motion-reduce:transform-none">
              <div className="w-12 h-12 rounded-xl bg-lavender text-primary-dark flex items-center justify-center mb-4 border border-primary/10">
                <CalendarCheck size={22} />
              </div>
              <h3 className="text-lg font-bold text-ink mb-2">Study Planner</h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Add tasks with subject, priority and due date.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 motion-reduce:transform-none">
              <div className="w-12 h-12 rounded-xl bg-lavender text-primary-dark flex items-center justify-center mb-4 border border-primary/10">
                <NotebookPen size={22} />
              </div>
              <h3 className="text-lg font-bold text-ink mb-2">Organized Notes</h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Save notes by subject and find them fast.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 motion-reduce:transform-none">
              <div className="w-12 h-12 rounded-xl bg-lavender text-primary-dark flex items-center justify-center mb-4 border border-primary/10">
                <TrendingUp size={22} />
              </div>
              <h3 className="text-lg font-bold text-ink mb-2">Progress Tracking</h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                See your completed work as a simple progress bar.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-8">
            How it works
          </h2>
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-11 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/45 to-indigo-400/20"
            />
            <div className="relative bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-indigo-600 text-white flex items-center justify-center font-bold text-base shadow-sm ring-4 ring-lavender mb-4">
                1
              </div>
              <h3 className="text-lg font-bold text-ink">Create account</h3>
            </div>
            <div className="relative bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-indigo-600 text-white flex items-center justify-center font-bold text-base shadow-sm ring-4 ring-lavender mb-4">
                2
              </div>
              <h3 className="text-lg font-bold text-ink">Add tasks and notes</h3>
            </div>
            <div className="relative bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-indigo-600 text-white flex items-center justify-center font-bold text-base shadow-sm ring-4 ring-lavender mb-4">
                3
              </div>
              <h3 className="text-lg font-bold text-ink">Track progress</h3>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 pb-14">
          <div className="rounded-2xl bg-gradient-to-r from-primary via-primary-dark to-indigo-700 text-white px-6 py-12 sm:py-16 text-center shadow-xl shadow-primary/20">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
              Ready to start studying smarter?
            </h2>
            <Link
              to="/auth"
              className="inline-flex items-center justify-center min-h-11 px-7 rounded-xl bg-white text-primary-dark font-semibold shadow-sm hover:bg-lavender transition-all duration-150 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
            >
              Get Started
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 bg-white/60 py-6 text-sm text-muted">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          StudyMate, FSD Project. Copyright 2026.
        </div>
      </footer>
    </div>
  )
}

export default Home
