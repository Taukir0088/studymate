import { useEffect, useRef, useState } from 'react'
import { AlertCircle, Camera, CheckCircle2, Trash2 } from 'lucide-react'
import AppLayout from '../components/AppLayout.jsx'
import Avatar from '../components/Avatar.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { apiRequest } from '../services/api.js'

// Shrinks the chosen image to a small square and returns it as text
function resizeImage(file, size = 256) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read the image.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('This file is not a valid image.'))
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = size
        canvas.height = size
        const ctx = canvas.getContext('2d')
        const side = Math.min(img.width, img.height) // crop the centre square
        const sx = (img.width - side) / 2
        const sy = (img.height - side) / 2
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size)
        resolve(canvas.toDataURL('image/jpeg', 0.8))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

const inputClass =
  'w-full min-h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-[15px] text-ink placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:bg-slate-50 disabled:text-muted disabled:cursor-not-allowed'

function Profile() {
  const { user, updateUser } = useAuth()
  const fileRef = useRef(null)

  const [form, setForm] = useState({
    name: user.name,
    course: user.course || '',
    semester: user.semester || '',
    bio: user.bio || '',
    avatar: user.avatar || '',
  })
  const [stats, setStats] = useState(null)
  const [message, setMessage] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  // Load the numbers shown on the profile card
  useEffect(() => {
    async function loadStats() {
      try {
        const taskData = await apiRequest('/tasks')
        const noteData = await apiRequest('/notes')
        setStats({
          tasks: taskData.tasks.length,
          completed: taskData.tasks.filter((t) => t.status === 'Completed').length,
          notes: noteData.notes.length,
        })
      } catch (err) {
        setStats(null)
      }
    }
    loadStats()
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handlePhoto(e) {
    const file = e.target.files[0]
    e.target.value = '' // lets you pick the same file again later
    if (!file) return

    if (!file.type.startsWith('image/')) return setError('Please choose an image file.')
    if (file.size > 5 * 1024 * 1024) return setError('Image must be smaller than 5 MB.')

    try {
      const avatar = await resizeImage(file)
      setForm({ ...form, avatar })
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleSave(e) {
    e.preventDefault()
    setError('')
    setMessage(null)

    if (form.name.trim().length < 2) return setError('Please enter your full name.')

    setSaving(true)
    try {
      const data = await apiRequest('/auth/profile', { method: 'PUT', body: form })
      updateUser(data.user)
      setMessage('Profile saved.')
      setTimeout(() => setMessage(null), 3000)
    } catch (err) {
      setError(err.message)
    }
    setSaving(false)
  }

  const photoChanged = form.avatar !== (user.avatar || '')

  return (
    <AppLayout title="My Profile">
      {message && (
        <div
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 mb-5"
          role="status"
        >
          <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-success" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 mb-5">
          <AlertCircle size={18} className="shrink-0 mt-0.5 text-danger" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left card: photo and summary */}
        <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden text-center">
          <div
            className="h-24 bg-gradient-to-r from-primary via-primary-dark to-indigo-600"
            aria-hidden="true"
          />
          <div className="px-6 pb-6 -mt-14">
            <div className="flex justify-center mb-3">
              <Avatar
                user={{ name: form.name, avatar: form.avatar }}
                size={120}
                alt={`${user.name} profile photo`}
                className="ring-4 ring-white shadow-lg"
              />
            </div>
            <h2 className="text-xl font-bold text-ink">{user.name}</h2>
            <div className="text-sm text-muted break-words mt-0.5">{user.email}</div>
            {user.course && <div className="text-sm font-semibold text-primary-dark mt-2">{user.course}</div>}
            {user.semester && <div className="text-xs font-medium text-muted mt-0.5">Semester {user.semester}</div>}

            <input ref={fileRef} type="file" accept="image/*" hidden onChange={handlePhoto} />
            <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-primary-dark hover:bg-lavender/60 hover:border-primary/30 active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                onClick={() => fileRef.current.click()}
              >
                <Camera size={16} /> {form.avatar ? 'Change photo' : 'Upload photo'}
              </button>
              {form.avatar && (
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 rounded-xl border border-red-200 bg-white text-sm font-semibold text-red-600 hover:bg-red-50 hover:border-red-300 hover:text-red-700 active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  onClick={() => setForm({ ...form, avatar: '' })}
                >
                  <Trash2 size={16} /> Remove
                </button>
              )}
            </div>
            {photoChanged && (
              <p className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 mt-3">
                Click "Save changes" to keep this photo.
              </p>
            )}

            <div className="grid grid-cols-3 gap-2.5 my-5">
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-3">
                <strong className="block text-xl font-bold text-ink">{stats ? stats.tasks : '-'}</strong>
                <span className="text-xs font-medium text-muted">Tasks</span>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-3">
                <strong className="block text-xl font-bold text-success">{stats ? stats.completed : '-'}</strong>
                <span className="text-xs font-medium text-muted">Done</span>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-100 p-3">
                <strong className="block text-xl font-bold text-primary-dark">{stats ? stats.notes : '-'}</strong>
                <span className="text-xs font-medium text-muted">Notes</span>
              </div>
            </div>
            <p className="text-xs font-medium text-muted">Member since {formatDate(user.createdAt)}</p>
          </div>
        </div>

        {/* Right card: edit form */}
        <form
          className="lg:col-span-7 xl:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-7"
          onSubmit={handleSave}
          noValidate
        >
          <h2 className="text-xl font-bold text-ink mb-5">Student information</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-ink mb-1.5">
                Full name
              </label>
              <input id="name" name="name" className={inputClass} value={form.name} onChange={handleChange} />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-ink mb-1.5">
                Email (cannot be changed)
              </label>
              <input id="email" className={inputClass} value={user.email} disabled />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="course" className="block text-sm font-semibold text-ink mb-1.5">
                Course
              </label>
              <input
                id="course"
                name="course"
                className={inputClass}
                value={form.course}
                onChange={handleChange}
                placeholder="e.g. MCA"
              />
            </div>
            <div>
              <label htmlFor="semester" className="block text-sm font-semibold text-ink mb-1.5">
                Semester
              </label>
              <select
                id="semester"
                name="semester"
                className={inputClass}
                value={form.semester}
                onChange={handleChange}
              >
                <option value="">Select</option>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={String(n)}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-5">
            <label htmlFor="bio" className="block text-sm font-semibold text-ink mb-1.5">
              About me ({form.bio.length}/200)
            </label>
            <textarea
              id="bio"
              name="bio"
              className={`${inputClass} min-h-[104px] py-2.5 resize-y`}
              maxLength={200}
              value={form.bio}
              onChange={handleChange}
              placeholder="A short line about you"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center min-h-11 px-6 rounded-xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-primary/20 hover:shadow-lg active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </form>
      </div>
    </AppLayout>
  )
}

export default Profile
