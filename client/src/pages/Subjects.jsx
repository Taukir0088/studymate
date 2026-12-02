import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, BookOpen } from 'lucide-react'
import AppLayout from '../components/AppLayout.jsx'
import { apiRequest } from '../services/api.js'

function isOverdue(task) {
  if (task.status !== 'Pending' || !task.dueDate) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(task.dueDate) < today
}

// Groups tasks and notes by subject name (ignores capital letters and extra spaces)
function groupBySubject(tasks, notes) {
  const map = {}

  function entry(name) {
    const key = name.trim().toLowerCase()
    if (!map[key]) map[key] = { name: name.trim(), tasks: 0, done: 0, overdue: 0, notes: 0 }
    return map[key]
  }

  tasks.forEach((t) => {
    const e = entry(t.subject)
    e.tasks += 1
    if (t.status === 'Completed') e.done += 1
    if (isOverdue(t)) e.overdue += 1
  })
  notes.forEach((n) => {
    entry(n.subject).notes += 1
  })

  return Object.values(map).sort((a, b) => a.name.localeCompare(b.name))
}

const avatarColors = [
  'bg-gradient-to-br from-primary to-indigo-600',
  'bg-gradient-to-br from-sky-500 to-blue-600',
  'bg-gradient-to-br from-emerald-500 to-teal-600',
  'bg-gradient-to-br from-amber-500 to-orange-500',
  'bg-gradient-to-br from-rose-500 to-pink-600',
]

function subjectAvatarClass(name) {
  const sum = (name || '').split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  return avatarColors[sum % avatarColors.length]
}

function Subjects() {
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const taskData = await apiRequest('/tasks')
        const noteData = await apiRequest('/notes')
        setSubjects(groupBySubject(taskData.tasks, noteData.notes))
      } catch (err) {
        setError(err.message)
      }
      setLoading(false)
    }
    load()
  }, [])

  return (
    <AppLayout title="My Subjects">
      {loading && <p className="text-sm font-medium text-muted py-6">Loading subjects...</p>}
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 mb-5">
          <AlertCircle size={18} className="shrink-0 mt-0.5 text-danger" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && subjects.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-10 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-lavender text-primary-dark flex items-center justify-center" aria-hidden="true">
            <BookOpen size={26} />
          </div>
          <h3 className="text-lg font-bold text-ink">No subjects yet</h3>
          <p className="text-sm sm:text-base text-muted mt-1 mb-5">
            Subjects appear automatically when you add tasks or notes.
          </p>
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center min-h-11 px-5 rounded-xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white text-sm font-semibold shadow-sm hover:shadow active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Add a task
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map((s) => {
          const percent = s.tasks === 0 ? 0 : Math.round((s.done / s.tasks) * 100)
          const letter = (s.name || '?').trim().charAt(0).toUpperCase()
          return (
            <div
              key={s.name}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`w-11 h-11 rounded-xl text-white font-bold text-lg flex items-center justify-center shadow-xs shrink-0 ${subjectAvatarClass(
                      s.name
                    )}`}
                  >
                    {letter}
                  </span>
                  <h3 className="text-lg font-bold text-ink truncate">{s.name}</h3>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-lavender text-primary-dark text-xs font-semibold shrink-0">
                  {s.notes} {s.notes === 1 ? 'note' : 'notes'}
                </span>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between gap-2 text-sm mb-2">
                  <span className="text-muted font-medium">
                    {s.tasks === 0 ? 'No tasks' : `${s.done} of ${s.tasks} tasks done`}
                  </span>
                  <strong className="font-bold text-ink">{percent}%</strong>
                </div>
                <div
                  className="h-3 rounded-full bg-slate-100 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={percent}
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-indigo-500 transition-all duration-300"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
              </div>

              {s.overdue > 0 && (
                <p className="mt-3.5">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-600 text-white">
                    {s.overdue} overdue
                  </span>
                </p>
              )}
            </div>
          )
        })}
      </div>
    </AppLayout>
  )
}

export default Subjects
