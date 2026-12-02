import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { AlertCircle, BookOpen, CalendarCheck, GraduationCap, NotebookPen, TrendingUp } from 'lucide-react'
import { apiRequest } from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'

const emptyForm = { name: '', email: '', password: '', confirmPassword: '' }

function Field({ label, name, type = 'text', value, onChange, error, placeholder, autoComplete }) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-semibold text-ink mb-1.5">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`w-full min-h-11 px-3.5 rounded-xl border bg-white text-[15px] text-ink placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 ${
          error
            ? 'border-danger focus:border-danger focus:ring-danger/20'
            : 'border-slate-300 focus:border-primary focus:ring-primary/20'
        }`}
        aria-invalid={error ? 'true' : 'false'}
      />
      {error && <div className="mt-1.5 text-xs font-medium text-danger">{error}</div>}
    </div>
  )
}

function Auth() {
  const { user, login } = useAuth()
  const [mode, setMode] = useState('signup')
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  const isSignUp = mode === 'signup'

  // Already logged in? Go straight to the dashboard.
  if (user) return <Navigate to="/dashboard" replace />

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function switchMode(newMode) {
    setMode(newMode)
    setForm(emptyForm)
    setErrors({})
    setServerError('')
  }

  function validate() {
    const newErrors = {}

    if (isSignUp && form.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name.'
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!emailPattern.test(form.email)) {
      newErrors.email = 'Enter a valid email address.'
    }

    if (!form.password) {
      newErrors.password = 'Password is required.'
    } else if (form.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters.'
    }

    if (isSignUp) {
      if (!form.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password.'
      } else if (form.password !== form.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match.'
      }
    }

    return newErrors
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError('')

    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setLoading(true)
    try {
      const path = isSignUp ? '/auth/signup' : '/auth/signin'
      const body = isSignUp
        ? form
        : { email: form.email, password: form.password }

      const data = await apiRequest(path, { method: 'POST', body })
      login(data) // saves the token and the user, then the redirect above runs
    } catch (error) {
      setServerError(error.message)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-page text-ink grid grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-primary via-primary-dark to-indigo-700 text-white p-12 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-indigo-400/20 blur-2xl"
        />

        <Link
          to="/"
          className="relative inline-flex items-center gap-2.5 font-bold text-2xl tracking-tight text-white w-fit min-h-11 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark"
        >
          <span
            className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 text-white inline-flex items-center justify-center shadow-sm"
            aria-hidden="true"
          >
            <GraduationCap size={20} strokeWidth={2.2} />
          </span>
          StudyMate
        </Link>

        <div className="relative my-auto max-w-md mx-auto w-full space-y-4" aria-hidden="true">
          <div className="rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-5 shadow-xl">
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="rounded-xl bg-white/15 p-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mb-2">
                  <CalendarCheck size={16} />
                </div>
                <div className="h-2 w-12 rounded-full bg-white/40" />
              </div>
              <div className="rounded-xl bg-white/15 p-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mb-2">
                  <NotebookPen size={16} />
                </div>
                <div className="h-2 w-10 rounded-full bg-white/40" />
              </div>
              <div className="rounded-xl bg-white/15 p-3">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center mb-2">
                  <TrendingUp size={16} />
                </div>
                <div className="h-2 w-14 rounded-full bg-white/40" />
              </div>
            </div>
            <div className="space-y-2.5">
              <div className="h-2.5 rounded-full bg-white/25 overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-white/80" />
              </div>
              <div className="flex items-center gap-3 pt-1">
                <span className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                  <BookOpen size={14} />
                </span>
                <div className="flex-1 space-y-1.5">
                  <div className="h-2.5 w-3/4 rounded-full bg-white/45" />
                  <div className="h-2 w-1/2 rounded-full bg-white/25" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative h-6" aria-hidden="true" />
      </div>

      <div className="flex flex-col items-center justify-center px-4 py-10 sm:px-8">
        <Link
          to="/"
          className="lg:hidden inline-flex items-center gap-2.5 font-bold text-xl tracking-tight text-ink mb-6 min-h-11 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <span
            className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-indigo-600 text-white inline-flex items-center justify-center shadow-sm"
            aria-hidden="true"
          >
            <GraduationCap size={18} strokeWidth={2.2} />
          </span>
          StudyMate
        </Link>

        <div className="w-full max-w-[440px] bg-white rounded-2xl border border-slate-200/80 shadow-xl shadow-slate-900/5 p-6 sm:p-8">
          <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-ink">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-muted">
            {isSignUp ? 'Start planning your studies today.' : 'Sign in to continue.'}
          </p>

          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-lavender/80 border border-primary/10 my-6">
            <button
              type="button"
              className={
                isSignUp
                  ? 'min-h-11 rounded-lg bg-white text-primary-dark font-semibold text-sm shadow-sm transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1'
                  : 'min-h-11 rounded-lg bg-transparent text-muted hover:text-ink font-semibold text-sm transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1'
              }
              onClick={() => switchMode('signup')}
            >
              Sign Up
            </button>
            <button
              type="button"
              className={
                !isSignUp
                  ? 'min-h-11 rounded-lg bg-white text-primary-dark font-semibold text-sm shadow-sm transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1'
                  : 'min-h-11 rounded-lg bg-transparent text-muted hover:text-ink font-semibold text-sm transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1'
              }
              onClick={() => switchMode('signin')}
            >
              Sign In
            </button>
          </div>

          {serverError && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 mb-4">
              <AlertCircle size={18} className="shrink-0 mt-0.5 text-danger" aria-hidden="true" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {isSignUp && (
              <Field
                label="Full name" name="name" value={form.name} onChange={handleChange}
                error={errors.name} placeholder="Your name" autoComplete="name"
              />
            )}
            <Field
              label="Email" name="email" type="email" value={form.email} onChange={handleChange}
              error={errors.email} placeholder="you@example.com" autoComplete="email"
            />
            <Field
              label="Password" name="password" type="password" value={form.password} onChange={handleChange}
              error={errors.password} placeholder="At least 8 characters"
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
            />
            {isSignUp && (
              <Field
                label="Confirm password" name="confirmPassword" type="password" value={form.confirmPassword}
                onChange={handleChange} error={errors.confirmPassword} autoComplete="new-password"
              />
            )}

            <button
              type="submit"
              className="w-full min-h-11 mt-2 px-5 rounded-xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-primary/20 hover:shadow-lg active:scale-[0.99] motion-reduce:transform-none transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              disabled={loading}
            >
              {loading ? 'Please wait...' : isSignUp ? 'Create account' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Auth
