import { useEffect, useRef, useState } from 'react'
import { Play, Pause, RotateCcw, CheckCircle2 } from 'lucide-react'
import AppLayout from '../components/AppLayout.jsx'

const MODES = {
  focus: { label: 'Focus', minutes: 25 },
  short: { label: 'Short break', minutes: 5 },
  long: { label: 'Long break', minutes: 15 },
}

function format(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const s = String(seconds % 60).padStart(2, '0')
  return `${m}:${s}`
}

function StudyTimer() {
  const [mode, setMode] = useState('focus')
  const [secondsLeft, setSecondsLeft] = useState(MODES.focus.minutes * 60)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const [sessions, setSessions] = useState(0)
  const endRef = useRef(0)

  const total = MODES[mode].minutes * 60

  // Runs the countdown while "running" is true
  useEffect(() => {
    if (!running) return

    endRef.current = Date.now() + secondsLeft * 1000
    const id = setInterval(() => {
      const left = Math.max(0, Math.round((endRef.current - Date.now()) / 1000))
      setSecondsLeft(left)
      if (left === 0) {
        clearInterval(id)
        setRunning(false)
        setFinished(true)
        if (mode === 'focus') setSessions((n) => n + 1)
      }
    }, 250)

    return () => clearInterval(id)
  }, [running, mode])

  // Shows the time in the browser tab title
  useEffect(() => {
    document.title = running ? `${format(secondsLeft)} - StudyMate` : 'StudyMate'
    return () => {
      document.title = 'StudyMate'
    }
  }, [running, secondsLeft])

  function changeMode(newMode) {
    setMode(newMode)
    setSecondsLeft(MODES[newMode].minutes * 60)
    setRunning(false)
    setFinished(false)
  }

  function reset() {
    setSecondsLeft(total)
    setRunning(false)
    setFinished(false)
  }

  function toggle() {
    if (secondsLeft === 0) return
    setFinished(false)
    setRunning(!running)
  }

  const elapsedPercent = ((total - secondsLeft) / total) * 100

  return (
    <AppLayout title="Study Timer">
      <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center">
        <div
          className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-lavender/80 border border-primary/10"
          role="tablist"
          aria-label="Timer mode"
        >
          {Object.keys(MODES).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={mode === key}
              className={
                mode === key
                  ? 'min-h-11 px-2 rounded-lg bg-white text-primary-dark font-semibold text-xs sm:text-sm shadow-sm transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1'
                  : 'min-h-11 px-2 rounded-lg bg-transparent text-muted hover:text-ink font-semibold text-xs sm:text-sm transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1'
              }
              onClick={() => changeMode(key)}
            >
              {MODES[key].label}
            </button>
          ))}
        </div>

        <div
          className="w-[260px] h-[260px] sm:w-[280px] sm:h-[280px] rounded-full mx-auto my-7 flex items-center justify-center shadow-[0_0_40px_rgba(109,92,232,0.22)] ring-4 ring-lavender/70 transition-shadow duration-300"
          style={{ background: `conic-gradient(var(--primary) ${elapsedPercent * 3.6}deg, #E2E8F0 0deg)` }}
        >
          <div className="w-[220px] h-[220px] sm:w-[240px] sm:h-[240px] rounded-full bg-white flex flex-col items-center justify-center shadow-inner">
            <div className="text-5xl sm:text-6xl font-bold tracking-tight text-primary-dark tabular-nums" aria-live="off">
              {format(secondsLeft)}
            </div>
            <div className="text-sm font-semibold text-muted mt-1">{MODES[mode].label}</div>
          </div>
        </div>

        {finished && (
          <div
            className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 mb-5"
            role="status"
          >
            <CheckCircle2 size={18} className="shrink-0 text-success" aria-hidden="true" />
            <span>
              {mode === 'focus' ? 'Focus session complete. Take a break!' : 'Break over. Ready to focus?'}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 my-5">
          <button
            className="inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-full bg-gradient-to-r from-primary to-indigo-600 hover:from-primary-dark hover:to-indigo-700 text-white font-semibold text-base shadow-md shadow-primary/25 hover:shadow-lg active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            onClick={toggle}
          >
            {running ? (
              <>
                <Pause size={18} /> Pause
              </>
            ) : (
              <>
                <Play size={18} /> {secondsLeft < total ? 'Resume' : 'Start'}
              </>
            )}
          </button>
          <button
            className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full border border-slate-200 bg-white text-ink font-semibold text-base hover:bg-lavender/50 hover:border-primary/30 hover:text-primary-dark active:scale-[0.98] motion-reduce:transform-none transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            onClick={reset}
          >
            <RotateCcw size={18} /> Reset
          </button>
        </div>

        <p className="text-sm text-muted">
          Focus sessions completed this visit: <strong className="font-bold text-ink">{sessions}</strong>
        </p>
      </div>
    </AppLayout>
  )
}

export default StudyTimer
