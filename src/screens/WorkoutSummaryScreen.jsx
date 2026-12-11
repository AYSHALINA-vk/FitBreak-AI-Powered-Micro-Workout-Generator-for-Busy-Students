import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Check, Clock3, Footprints } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import TiltCard from '../components/TiltCard.jsx'
import ParticleField from '../components/ParticleField.jsx'
import { exerciseDatabase } from '../data/exercises.js'
import { getCompletedExerciseIdsToday } from '../lib/progressStorage.js'
import { getProgressStats } from '../lib/progressStats.js'
import useReducedMotion from '../hooks/useReducedMotion.js'

const formatDuration = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
const formatMinutes = (seconds) => `${(seconds / 60).toFixed(seconds % 60 === 0 ? 0 : 1)} min`
const confettiColors = ['var(--color-lime)', 'var(--color-text)', 'var(--color-rest)', 'var(--color-warn)']

function AnimatedCount({ value, format }) {
  const prefersReducedMotion = useReducedMotion()
  const [count, setCount] = useState(() => (prefersReducedMotion ? value : 0))

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(value)
      return undefined
    }

    let startTime = null
    let frameId
    const updateCount = (timestamp) => {
      if (startTime === null) startTime = timestamp
      const progress = Math.min(1, (timestamp - startTime) / 800)
      const easedProgress = 1 - ((1 - progress) ** 3)
      setCount(Math.round(value * easedProgress))
      if (progress < 1) frameId = window.requestAnimationFrame(updateCount)
    }

    frameId = window.requestAnimationFrame(updateCount)
    return () => window.cancelAnimationFrame(frameId)
  }, [prefersReducedMotion, value])

  return format(prefersReducedMotion ? value : count)
}

function ConfettiBurst() {
  const prefersReducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const confettiPieces = useMemo(() => Array.from({ length: 30 }, (_, pieceIndex) => ({
    id: pieceIndex,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 180}ms`,
    duration: `${2100 + Math.random() * 700}ms`,
    drift: `${Math.round(Math.random() * 140 - 70)}px`,
    rotation: `${Math.round(Math.random() * 720 - 360)}deg`,
    width: `${5 + Math.random() * 4}px`,
    height: `${7 + Math.random() * 8}px`,
    color: confettiColors[pieceIndex % confettiColors.length],
    radius: pieceIndex % 2 === 0 ? '1px' : '999px',
  })), [])

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false)
      return undefined
    }

    setVisible(true)
    const timeoutId = window.setTimeout(() => setVisible(false), 3000)
    return () => window.clearTimeout(timeoutId)
  }, [prefersReducedMotion])

  if (!visible || prefersReducedMotion) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {confettiPieces.map((piece) => (
        <span
          className="animate-confetti-fall absolute top-0"
          key={piece.id}
          style={{
            left: piece.left,
            width: piece.width,
            height: piece.height,
            backgroundColor: piece.color,
            borderRadius: piece.radius,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
            '--confetti-drift': piece.drift,
            '--confetti-rotation': piece.rotation,
          }}
        />
      ))}
    </div>
  )
}

function CelebrationMark() {
  return (
    <div aria-hidden="true" className="relative mx-auto grid size-24 place-items-center">
      <span className="absolute inset-2 rounded-full bg-lime/20 blur-2xl" />
      <span className="completion-burst-ring completion-burst-ring-one" />
      <span className="completion-burst-ring completion-burst-ring-two" />
      <span className="completion-burst-ring completion-burst-ring-three" />
      <span className="animate-pop relative grid size-16 place-items-center rounded-full bg-lime text-bg shadow-[0_0_36px_color-mix(in_srgb,var(--color-lime)_45%,transparent)]">
        <Check className="animate-draw-check" size={32} strokeWidth={3} />
      </span>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, formatValue }) {
  const prefersReducedMotion = useReducedMotion()
  const [sparkle, setSparkle] = useState(prefersReducedMotion)

  useEffect(() => {
    if (prefersReducedMotion) {
      setSparkle(true)
      return undefined
    }
    setSparkle(false)
    const timeoutId = window.setTimeout(() => setSparkle(true), 800)
    return () => window.clearTimeout(timeoutId)
  }, [prefersReducedMotion, value])

  return (
    <TiltCard className="h-full">
    <Card className={`stat-count-card h-full p-5 sm:p-6 ${sparkle ? 'is-sparkling' : ''}`}>
      <span className="grid size-11 place-items-center rounded-2xl bg-lime/10 text-lime">
        <Icon aria-hidden="true" size={21} />
      </span>
      <p className="mt-5 text-3xl font-semibold tabular-nums tracking-tight text-text">
        {typeof value === 'number' && formatValue ? <AnimatedCount format={formatValue} value={value} /> : value}
      </p>
      <p className="mt-1 text-base font-medium text-muted">{label}</p>
    </Card>
    </TiltCard>
  )
}

function WeeklyActivity({ history }) {
  const { weeklyActivity } = getProgressStats(history)
  const maximum = Math.max(1, ...weeklyActivity.map((day) => day.activeSeconds))

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="text-xl font-semibold text-text">This week</h2>
      <p className="mt-1 text-base text-muted">Active time by day</p>
      <div aria-label="Weekly activity chart based on saved workouts" className="mt-5 grid grid-cols-7 gap-2" role="img">
        {weeklyActivity.map((day, index) => {
          const height = day.activeSeconds === 0 ? 4 : Math.max(8, (day.activeSeconds / maximum) * 104)
          return (
            <div className="flex min-w-0 flex-col items-center gap-2" key={day.dateKey}>
              <span className="text-center text-xs tabular-nums text-muted">{day.activeSeconds ? formatMinutes(day.activeSeconds) : '—'}</span>
              <div className="flex h-28 w-full items-end justify-center rounded-xl bg-bg px-1">
                <span className="animate-bar-grow animate-stagger-60 w-full max-w-7 rounded-full bg-lime shadow-[0_0_14px_color-mix(in_srgb,var(--color-lime)_25%,transparent)]" style={{ height: `${height}px`, '--stagger': index }} />
              </div>
              <span className="text-sm font-medium text-muted">{day.label}</span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

export default function WorkoutSummaryScreen({ onMarkDone, onBackToExercises, record, history = [], storageWarning }) {
  const completedIds = getCompletedExerciseIdsToday(history)
  const exercisesById = new Map(exerciseDatabase.map((exercise) => [exercise.id, exercise]))
  const completedExercises = completedIds
    .map((id) => exercisesById.get(id))
    .filter(Boolean)
  const setsCompleted = Number.isInteger(record.setsCompleted) ? record.setsCompleted : null

  return (
    <main className="relative isolate min-h-svh overflow-hidden bg-bg px-5 pb-28 sm:px-8 sm:pb-12">
      <ParticleField />
      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between py-6">
        <span className="text-lg font-bold tracking-tight text-text">Break<span className="text-lime">Fit</span></span>
      </header>

      <section className="relative z-10 mx-auto max-w-4xl">
        <Card className="relative overflow-hidden border-lime/20">
          <div className="summary-glow relative overflow-hidden px-5 py-8 text-center sm:px-10 sm:py-10">
            <ConfettiBurst />
            <div className="relative z-10">
            <CelebrationMark />
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-text sm:text-4xl">Workout complete!</h1>
            <p className="mx-auto mt-3 max-w-xl text-lg leading-7 text-muted">
              Your completed session is saved. Take a moment to celebrate showing up.
            </p>

            <div className="mx-auto mt-7 grid max-w-lg grid-cols-2 gap-3 text-left">
              <StatCard formatValue={formatDuration} icon={Clock3} label="Time" value={record.totalSeconds} />
              <StatCard formatValue={(count) => String(count)} icon={Footprints} label="Sets completed" value={setsCompleted ?? '—'} />
            </div>

            <div className="mx-auto mt-7 flex max-w-lg flex-col gap-3 sm:flex-row">
              <Button className="flex-1" onClick={onMarkDone}>Mark as done</Button>
              <Button className="flex-1" onClick={onBackToExercises} variant="secondary">
                <ArrowLeft aria-hidden="true" size={17} /> Back to exercises
              </Button>
            </div>
            </div>
          </div>
          {storageWarning && <p className="border-t border-border px-5 py-3 text-base leading-6 text-warn" role="status">{storageWarning}</p>}
        </Card>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <Card className="p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-text">Today</h2>
            {completedExercises.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {completedExercises.map((exercise) => (
                  <li className="flex items-center gap-3 rounded-2xl border border-border bg-bg px-4 py-3 text-lg text-text" key={exercise.id}>
                    <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-success/15 text-success"><Check size={16} strokeWidth={3} /></span>
                    {exercise.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-lg leading-7 text-muted">No exercises saved for today yet.</p>
            )}
          </Card>
          <WeeklyActivity history={history} />
        </div>

        <p className="mt-6 text-center text-base text-muted">Progress is saved on this device only.</p>
      </section>
    </main>
  )
}
