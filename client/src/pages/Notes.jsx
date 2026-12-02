import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Search, CheckCircle2, AlertCircle, NotebookPen } from 'lucide-react'
import AppLayout from '../components/AppLayout.jsx'
import Modal from '../components/Modal.jsx'
import { apiRequest } from '../services/api.js'

const emptyForm = { title: '', subject: '', content: '' }

const tagColors = [
  'bg-lavender text-primary-dark border-primary/15',
  'bg-sky-100 text-sky-800 border-sky-200',
  'bg-emerald-100 text-emerald-800 border-emerald-200',
  'bg-amber-100 text-amber-800 border-amber-200',
  'bg-indigo-100 text-indigo-800 border-indigo-200',
  'bg-rose-100 text-rose-800 border-rose-200',
]

function subjectTagClass(subject) {
  const sum = (subject || '').split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  return tagColors[sum % tagColors.length]
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

function preview(text) {
  return text.length > 120 ? text.slice(0, 120) + '...' : text
}

const inputClass =
  'w-full min-h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-[15px] text-ink placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

function Notes() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [message, setMessage] = useState(null)
  const [search, setSearch] = useState('')

  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)

  const [viewNote, setViewNote] = useState(null)

  useEffect(() => {
    async function loadNotes() {
      try {
        const data = await apiRequest('/notes')
        setNotes(data.notes)
      } catch (error) {
        setLoadError(error.message)
      }
      setLoading(false)
    }
    loadNotes()
  }, [])

  function showMessage(type, text) {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 3000)
  }

  const visibleNotes = notes.filter((n) =>
    n.title.toLowerCase().includes(search.trim().toLowerCase())
  )

  function openAdd() {
    setEditingId(null)
    setForm(emptyForm)
    setFormError('')
    setFormOpen(true)
  }

  function openEdit(note) {
    setViewNote(null)
    setEditingId(note._id)
    setForm({ title: note.title, subject: note.subject, content: note.content })
    setFormError('')
    setFormOpen(true)
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSave(e) {
    e.preventDefault()
    if (!form.title.trim()) return setFormError('Title is required.')
    if (!form.subject.trim()) return setFormError('Subject is required.')
    if (!form.content.trim()) return setFormError('Content is required.')

    setSaving(true)
    setFormError('')
    try {
      if (editingId) {
        const data = await apiRequest(`/notes/${editingId}`, { method: 'PUT', body: form })
        setNotes(notes.map((n) => (n._id === editingId ? data.note : n)))
        showMessage('success', 'Note updated.')
      } else {
        const data = await apiRequest('/notes', { method: 'POST', body: form })
        setNotes([data.note, ...notes])
        showMessage('success', 'Note added.')
      }
      setFormOpen(false)
    } catch (error) {
      setFormError(error.message)
    }
    setSaving(false)
  }

  async function handleDelete(note) {
    if (!window.confirm(`Delete "${note.title}"? This cannot be undone.`)) return
    try {
      await apiRequest(`/notes/${note._id}`, { method: 'DELETE' })
      setNotes(notes.filter((n) => n._id !== note._id))
      setViewNote(null)
      showMessage('success', 'Note deleted.')
    } catch (error) {
      showMessage('error', error.message)
    }
  }

  return (
    <AppLayout title="Study Notes">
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

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="relative flex-1 min-w-[220px] max-w-lg">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
            aria-hidden="true"
          />
          <input
            className="w-full min-h-11 pl-10 pr-4 rounded-xl border border-slate-300 bg-white text-[15px] text-ink placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            placeholder="Search by title"
            aria-label="Search notes by title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button
          className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white text-sm font-semibold shadow-sm hover:shadow active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          onClick={openAdd}
        >
          <Plus size={18} /> Add Note
        </button>
      </div>

      {loading && <p className="text-sm font-medium text-muted py-6">Loading notes...</p>}
      {loadError && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 mb-4">
          <AlertCircle size={18} className="shrink-0 mt-0.5 text-danger" aria-hidden="true" />
          <span>{loadError}</span>
        </div>
      )}

      {!loading && !loadError && notes.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-10 text-center">
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-lavender text-primary-dark flex items-center justify-center" aria-hidden="true">
            <NotebookPen size={26} />
          </div>
          <h3 className="text-lg font-bold text-ink">No notes yet</h3>
          <p className="text-sm sm:text-base text-muted mt-1 mb-5">
            Save your first study note to see it here.
          </p>
          <button
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white text-sm font-semibold shadow-sm hover:shadow active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            onClick={openAdd}
          >
            <Plus size={18} /> Add Note
          </button>
        </div>
      )}

      {!loading && notes.length > 0 && visibleNotes.length === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-10 text-center">
          <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-slate-100 text-muted flex items-center justify-center" aria-hidden="true">
            <Search size={22} />
          </div>
          <p className="text-sm sm:text-base text-muted">No notes match "{search}".</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleNotes.map((note) => (
          <article
            key={note._id}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 motion-reduce:transform-none flex flex-col"
          >
            <span
              className={`inline-flex items-center self-start px-3 py-1 rounded-full text-xs font-semibold border ${subjectTagClass(
                note.subject
              )}`}
            >
              {note.subject}
            </span>
            <h3 className="text-lg font-bold text-ink mt-3 mb-2">{note.title}</h3>
            <p className="text-sm text-muted leading-relaxed line-clamp-3 flex-1">
              {preview(note.content)}
            </p>
            <div className="flex items-center justify-between flex-wrap gap-2 mt-5 pt-4 border-t border-slate-100">
              <span className="text-xs font-medium text-muted">{formatDate(note.createdAt)}</span>
              <div className="flex items-center gap-1.5">
                <button
                  className="inline-flex items-center justify-center min-h-11 px-3.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-primary-dark hover:bg-lavender/60 hover:border-primary/30 active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  onClick={() => setViewNote(note)}
                >
                  View
                </button>
                <button
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 bg-white text-muted hover:bg-lavender/60 hover:border-primary/30 hover:text-primary-dark active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  onClick={() => openEdit(note)}
                  aria-label="Edit note"
                >
                  <Pencil size={16} />
                </button>
                <button
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-red-200 bg-white text-red-600 hover:bg-red-50 hover:border-red-300 hover:text-red-700 active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  onClick={() => handleDelete(note)}
                  aria-label="Delete note"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* View modal */}
      {viewNote && (
        <Modal title={viewNote.title} onClose={() => setViewNote(null)}>
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${subjectTagClass(
              viewNote.subject
            )}`}
          >
            {viewNote.subject}
          </span>
          <p className="whitespace-pre-wrap text-[15px] leading-7 text-ink my-4">{viewNote.content}</p>
          <p className="text-xs font-medium text-muted pt-3 border-t border-slate-100">
            Created {formatDate(viewNote.createdAt)}
          </p>
        </Modal>
      )}

      {/* Add / Edit modal */}
      {formOpen && (
        <Modal title={editingId ? 'Edit note' : 'Add note'} onClose={() => setFormOpen(false)}>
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
                placeholder="e.g. Normalization basics"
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
                placeholder="e.g. Database"
              />
            </div>
            <div className="mb-5">
              <label htmlFor="content" className="block text-sm font-semibold text-ink mb-1.5">
                Content
              </label>
              <textarea
                id="content"
                name="content"
                className={`${inputClass} min-h-[160px] py-2.5 resize-y`}
                value={form.content}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-11 px-5 rounded-xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-primary/20 hover:shadow-lg active:scale-[0.99] motion-reduce:transform-none transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              disabled={saving}
            >
              {saving ? 'Saving...' : editingId ? 'Save changes' : 'Add note'}
            </button>
          </form>
        </Modal>
      )}
    </AppLayout>
  )
}

export default Notes
