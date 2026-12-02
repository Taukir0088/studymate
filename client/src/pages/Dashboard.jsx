import { useEffect, useState } from 'react'
import {
  Plus,
  Pencil,
  Trash2,
  Check,
  RotateCcw,
  ListTodo,
  Clock,
  CheckCircle2,
  StickyNote,
  AlertCircle,
  ClipboardList,
} from 'lucide-react'
import AppLayout from '../components/AppLayout.jsx'
import Modal from '../components/Modal.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { apiRequest } from '../services/api.js'

const emptyForm = {
  title: '',
  subject: '',
  description: '',
  dueDate: '',
  priority: 'Medium',
  status: 'Pending',
}

function isOverdue(task) {
  if (task.status !== 'Pending' || !task.dueDate) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(task.dueDate) < today
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

const priorityBorder = {
  High: 'border-l-4 border-l-red-500',
  Medium: 'border-l-4 border-l-amber-500',
  Low: 'border-l-4 border-l-sky-500',
}

const priorityBadge = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-amber-100 text-amber-800',
  Low: 'bg-sky-100 text-sky-800',
}

const inputClass =
  'w-full min-h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-[15px] text-ink placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

function Dashboard() {
  const { user } = useAuth()

  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [noteCount, setNoteCount] = useState(null)
  const [message, setMessage] = useState(null) // { type: 'success' | 'error', text }

  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)

  // Load tasks and the notes count once when the page opens
  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await apiRequest('/tasks')
        setTasks(data.tasks)
        const noteData = await apiRequest('/notes')
        setNoteCount(noteData.notes.length)
      } catch (error) {
        setLoadError(error.message)
      }
      setLoading(false)
    }
    loadTasks()
  }, [])

  function showMessage(type, text) {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 3000)
  }

  // Numbers calculated from the real data
  const total = tasks.length
  const completed = tasks.filter((t) => t.status === 'Completed').length
  const pending = total - completed
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  const visibleTasks = tasks.filter(
    (t) =>
      (statusFilter === 'All' || t.status === statusFilter) &&
      (priorityFilter === 'All' || t.priority === priorityFilter)
  )

  function openAdd() {
    setEditingId(null)
    setForm(emptyForm)
    setFormError('')
    setModalOpen(true)
  }

  function openEdit(task) {
    setEditingId(task._id)
    setForm({
      title: task.title,
      subject: task.subject,
      description: task.description || '',
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
      priority: task.priority,
      status: task.status,
    })
    setFormError('')
    setModalOpen(true)
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSave(e) {
    e.preventDefault()
    if (!form.title.trim()) return setFormError('Title is required.')
    if (!form.subject.trim()) return setFormError('Subject is required.')

    setSaving(true)
    setFormError('')
    try {
      if (editingId) {
        const data = await apiRequest(`/tasks/${editingId}`, { method: 'PUT', body: form })
        setTasks(tasks.map((t) => (t._id === editingId ? data.task : t)))
        showMessage('success', 'Task updated.')
      } else {
        const data = await apiRequest('/tasks', { method: 'POST', body: form })
        setTasks([data.task, ...tasks])
        showMessage('success', 'Task added.')
      }
      setModalOpen(false)
    } catch (error) {
      setFormError(error.message)
    }
    setSaving(false)
  }

  async function changeStatus(task, status) {
    try {
      const data = await apiRequest(`/tasks/${task._id}`, { method: 'PUT', body: { status } })
      setTasks(tasks.map((t) => (t._id === task._id ? data.task : t)))
      showMessage('success', status === 'Completed' ? 'Task marked as completed.' : 'Task reopened.')
    } catch (error) {
      showMessage('error', error.message)
    }
  }

  async function handleDelete(task) {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return
    try {
      await apiRequest(`/tasks/${task._id}`, { method: 'DELETE' })
      setTasks(tasks.filter((t) => t._id !== task._id))
      showMessage('success', 'Task deleted.')
    } catch (error) {
      showMessage('error', error.message)
    }
  }

  return (
    <AppLayout title={`Welcome, ${user.name}`}>
      {message && (
        <div
          className={
            message.type === 'success'
              ? 'flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 mb-5'
              : 'flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 mb-5'
          }
          role="status"
        >
          {message.type === 'success' ? (
            <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-success" aria-hidden="true" />
          ) : (
            <AlertCircle size={18} className="shrink-0 mt-0.5 text-danger" aria-hidden="true" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-muted">Total tasks</div>
            <div className="text-3xl font-bold text-ink mt-1">{total}</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-lavender text-primary-dark flex items-center justify-center shrink-0" aria-hidden="true">
            <ListTodo size={22} />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-muted">Pending tasks</div>
            <div className="text-3xl font-bold text-ink mt-1">{pending}</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0" aria-hidden="true">
            <Clock size={22} />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-muted">Completed tasks</div>
            <div className="text-3xl font-bold text-ink mt-1">{completed}</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-100 text-success flex items-center justify-center shrink-0" aria-hidden="true">
            <CheckCircle2 size={22} />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium text-muted">Total notes</div>
            <div className="text-3xl font-bold text-ink mt-1">{noteCount === null ? '-' : noteCount}</div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0" aria-hidden="true">
            <StickyNote size={22} />
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm mt-4">
        <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
          <strong className="text-base font-bold text-ink">Progress</strong>
          <span className="text-sm font-medium text-muted">
            {total === 0 ? 'No tasks yet' : `${percent}% completed`}
          </span>
        </div>
        <div
          className="h-3.5 rounded-full bg-slate-100 overflow-hidden"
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

      {/* Task section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-8 mb-4">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">My tasks</h2>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            className="min-h-11 px-3 rounded-xl border border-slate-300 bg-white text-sm font-medium text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 cursor-pointer"
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All status</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
          <select
            className="min-h-11 px-3 rounded-xl border border-slate-300 bg-white text-sm font-medium text-ink focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 cursor-pointer"
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="All">All priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <button
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white text-sm font-semibold shadow-sm hover:shadow active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            onClick={openAdd}
          >
            <Plus size={18} /> Add Task
          </button>
        </div>
      </div>

      {loading && <p className="text-sm font-medium text-muted py-6">Loading tasks...</p>}
      {loadError && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 mb-4">
          <AlertCircle size={18} className="shrink-0 mt-0.5 text-danger" aria-hidden="true" />
          <span>{loadError}</span>
        </div>
      )}

      {!loading && !loadError && total === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-10 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-lavender text-primary-dark flex items-center justify-center" aria-hidden="true">
            <ClipboardList size={26} />
          </div>
          <h3 className="text-lg font-bold text-ink">No tasks yet</h3>
          <p className="text-sm sm:text-base text-muted mt-1 mb-5">
            Add your first study task to get started.
          </p>
          <button
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white text-sm font-semibold shadow-sm hover:shadow active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            onClick={openAdd}
          >
            <Plus size={18} /> Add Task
          </button>
        </div>
      )}

      {!loading && total > 0 && visibleTasks.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-10 text-center">
          <p className="text-sm sm:text-base text-muted">No tasks match these filters.</p>
        </div>
      )}

      <div className="space-y-3">
        {visibleTasks.map((task) => {
          const overdue = isOverdue(task)
          const done = task.status === 'Completed'
          return (
            <div
              key={task._id}
              className={`rounded-2xl border p-4 sm:p-5 shadow-xs hover:shadow-md transition-all duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                priorityBorder[task.priority] || 'border-l-4 border-l-slate-300'
              } ${
                overdue
                  ? 'bg-red-50/75 border-red-200'
                  : 'bg-white border-slate-200/80'
              } ${done ? 'opacity-75' : ''}`}
            >
              <div className="min-w-0">
                <div className={`text-base sm:text-lg font-semibold text-ink ${done ? 'line-through text-muted' : ''}`}>
                  {task.title}
                </div>
                <div className="text-sm text-muted mt-1 mb-2">
                  {task.subject}
                  {task.dueDate && ` - due ${formatDate(task.dueDate)}`}
                </div>
                {task.description && (
                  <div className="text-sm text-ink/85 mb-2.5 leading-relaxed">{task.description}</div>
                )}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      priorityBadge[task.priority] || 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {task.priority}
                  </span>
                  {done && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                      Completed
                    </span>
                  )}
                  {overdue && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-600 text-white">
                      Overdue
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {done ? (
                  <button
                    className="inline-flex items-center justify-center gap-1.5 min-h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-ink hover:bg-lavender/60 hover:border-primary/30 hover:text-primary-dark active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    onClick={() => changeStatus(task, 'Pending')}
                  >
                    <RotateCcw size={16} /> Reopen
                  </button>
                ) : (
                  <button
                    className="inline-flex items-center justify-center gap-1.5 min-h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-ink hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    onClick={() => changeStatus(task, 'Completed')}
                  >
                    <Check size={16} /> Mark done
                  </button>
                )}
                <button
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 bg-white text-muted hover:bg-lavender/60 hover:border-primary/30 hover:text-primary-dark active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  onClick={() => openEdit(task)}
                  aria-label="Edit task"
                >
                  <Pencil size={16} />
                </button>
                <button
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-red-200 bg-white text-red-600 hover:bg-red-50 hover:border-red-300 hover:text-red-700 active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  onClick={() => handleDelete(task)}
                  aria-label="Delete task"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Add / Edit modal */}
      {modalOpen && (
        <Modal title={editingId ? 'Edit task' : 'Add task'} onClose={() => setModalOpen(false)}>
          <form onSubmit={handleSave} noValidate>
            {formError && (
              <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 mb-4">
                <AlertCircle size={18} className="shrink-0 mt-0.5 text-danger" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            <div className="mb-4">
              <label htmlFor="title" className="block text-sm font-semibold text-ink mb-1.5">
                Title
              </label>
              <input
                id="title"
                name="title"
                className={inputClass}
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Revise React hooks"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="subject" className="block text-sm font-semibold text-ink mb-1.5">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                className={inputClass}
                value={form.subject}
                onChange={handleChange}
                placeholder="e.g. FSD"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="description" className="block text-sm font-semibold text-ink mb-1.5">
                Description (optional)
              </label>
              <textarea
                id="description"
                name="description"
                className={`${inputClass} min-h-[96px] py-2.5 resize-y`}
                value={form.description}
                onChange={handleChange}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div>
                <label htmlFor="dueDate" className="block text-sm font-semibold text-ink mb-1.5">
                  Due date
                </label>
                <input
                  id="dueDate"
                  name="dueDate"
                  type="date"
                  className={inputClass}
                  value={form.dueDate}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="priority" className="block text-sm font-semibold text-ink mb-1.5">
                  Priority
                </label>
                <select id="priority" name="priority" className={inputClass} value={form.priority} onChange={handleChange}>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
            </div>
            <div className="mb-5">
              <label htmlFor="status" className="block text-sm font-semibold text-ink mb-1.5">
                Status
              </label>
              <select id="status" name="status" className={inputClass} value={form.status} onChange={handleChange}>
                <option>Pending</option>
                <option>Completed</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full min-h-11 px-5 rounded-xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-primary/20 hover:shadow-lg active:scale-[0.99] motion-reduce:transform-none transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              disabled={saving}
            >
              {saving ? 'Saving...' : editingId ? 'Save changes' : 'Add task'}
            </button>
          </form>
        </Modal>
      )}
    </AppLayout>
  )
}

export default Dashboard
