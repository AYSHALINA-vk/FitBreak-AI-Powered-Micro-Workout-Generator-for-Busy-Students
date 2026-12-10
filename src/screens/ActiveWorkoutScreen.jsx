import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Check, CirclePause, CirclePlay, Clock3, SkipForward } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Pill from '../components/Pill.jsx'
import {
  advanceTimerToNow,
  createTimerState,
  createWorkoutTimeline,
  moveToSegment,
} from '../lib/workoutTimeline.js'

const formatClock = (seconds) => {
  const safeSeconds = Math.max(0, seconds)
  return `${Math.floor(safeSeconds / 60)}:${String(safeSeconds % 60).padStart(2, '0')}`
}

const secondsRemaining = (milliseconds) => Math.ceil(Math.max(0, milliseconds) / 1000)

function elapsedSeconds(timer, timeline) {
  if (timer.completed) return timeline.reduce((total, segment) => total + segment.durationSeconds, 0)
  const completed = timeline
    .slice(0, timer.segmentIndex)
    .reduce((total, segment) => total + segment.durationSeconds, 0)
  const current = timeline[timer.segmentIndex]
  if (!current) return completed
  return completed + (current.durationSeconds - timer.remainingMs / 1000)
}

export default function ActiveWorkoutScreen({ onComplete, onQuit, workout }) {
  const timeline = useMemo(() => createWorkoutTimeline(workout), [workout])
  const [timer, setTimer] = useState(() => createTimerState(timeline))
  const [quitConfirmation, setQuitConfirmation] = useState(false)
  const timerRef = useRef(timer)
  const resumeAfterQuitRef = useRef(false)
  const completionHandledRef = useRef(false)

  const commitTimer = useCallback((nextTimer) => {
    timerRef.current = nextTimer
    setTimer(nextTimer)
  }, [])

  const syncToNow = useCallback(() => {
    const previous = timerRef.current
    const next = advanceTimerToNow(previous, timeline, Date.now())
    const shouldRender = previous !== next && (
      previous.segmentIndex !== next.segmentIndex
      || previous.completed !== next.completed
      || secondsRemaining(previous.remainingMs) !== secondsRemaining(next.remainingMs)
    )
    timerRef.current = next
    if (shouldRender) setTimer(next)
    return next
  }, [timeline])

  useEffect(() => {
    if (timer.paused || timer.completed) return undefined

    const sync = () => syncToNow()
    const intervalId = window.setInterval(sync, 250)
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('focus', sync)

    return () => {
      window.clearInterval(intervalId)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('focus', sync)
    }
  }, [syncToNow, timer.paused, timer.completed])

  useEffect(() => {
    if (timer.completed && !timer.skippedToEnd && !completionHandledRef.current) {
      completionHandledRef.current = true
      onComplete()
    }
  }, [onComplete, timer.completed, timer.skippedToEnd])

  const pause = () => {
    const current = syncToNow()
    if (!current.completed) {
      commitTimer({ ...current, deadline: null, paused: true })
    }
  }

  const resume = () => {
    const current = timerRef.current
    if (!current.completed) {
      commitTimer({
        ...current,
        deadline: Date.now() + current.remainingMs,
        paused: false,
      })
    }
  }

  const next = () => {
    const current = syncToNow()
    if (!current.completed) {
      const nextMovementIndex = timeline.findIndex((segment, index) => (
        index > current.segmentIndex && ['exercise', 'cooldown'].includes(segment.phase)
      ))
      commitTimer(moveToSegment(
        current,
        nextMovementIndex === -1 ? timeline.length : nextMovementIndex,
        timeline,
      ))
    }
  }

  const openQuitConfirmation = () => {
    const current = syncToNow()
    resumeAfterQuitRef.current = !current.paused && !current.completed
    if (!current.completed) {
      commitTimer({ ...current, deadline: null, paused: true })
    }
    setQuitConfirmation(true)
  }

  const cancelQuit = () => {
    setQuitConfirmation(false)
    if (resumeAfterQuitRef.current) resume()
    resumeAfterQuitRef.current = false
  }

  const currentSegment = timeline[timer.segmentIndex]
  const plannedSeconds = timeline.reduce((total, segment) => total + segment.durationSeconds, 0)
  const elapsed = elapsedSeconds(timer, timeline)
  const progressPercent = plannedSeconds > 0 ? Math.min(100, (elapsed / plannedSeconds) * 100) : 100
  const currentSegmentProgress = currentSegment
    ? Math.min(100, ((currentSegment.durationSeconds * 1000 - timer.remainingMs) / (currentSegment.durationSeconds * 1000)) * 100)
    : 100
  const exerciseCount = workout.exercises.length

  return (
    <main className="min-h-svh bg-bg px-5 pb-24 sm:px-8 sm:pb-12">
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between py-6">
        <span className="text-lg font-bold tracking-tight text-text">Gesture<span className="text-lime">Fit</span></span>
        <Button className="px-4" onClick={openQuitConfirmation} variant="ghost">
          <ArrowLeft aria-hidden="true" size={15} /> Quit
        </Button>
      </header>

      <section className="mx-auto max-w-4xl pt-4 sm:pt-8">
        {timer.completed ? (
          <Card className="mx-auto max-w-xl px-6 py-12 text-center sm:px-10">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-success text-bg">
              <Check aria-hidden="true" size={25} strokeWidth={2.8} />
            </span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-lime">
              {timer.skippedToEnd ? 'Workout ended' : 'Break complete'}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-text">
              {timer.skippedToEnd ? 'Session ended early.' : 'Nice work.'}
            </h1>
            <p className="mt-3 text-lg leading-7 text-muted">
              {timer.skippedToEnd
                ? 'You moved past the final segment before its timer finished.'
                : `You finished your ${workout.preferences.time} ${workout.preferences.goal.toLowerCase()} break.`}
            </p>
            <Button className="mt-7" onClick={onQuit}>Back to workout</Button>
          </Card>
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">Active workout</p>
                <h1 className="mt-2 text-2xl font-semibold tracking-tight text-text sm:text-3xl">{workout.title}</h1>
              </div>
              <Pill tone="lime">{formatClock(plannedSeconds)} total</Pill>
            </div>

            <div aria-label={`Workout progress ${Math.round(progressPercent)} percent`} className="mb-5 h-1.5 overflow-hidden rounded-full bg-border" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progressPercent)}>
              <div className="h-full rounded-full bg-lime transition-[width] duration-200" style={{ width: `${progressPercent}%` }} />
            </div>

            <Card className="overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-8">
                <Pill tone={currentSegment.phase === 'rest' ? 'rest' : 'lime'}>{currentSegment.phase === 'rest' ? 'Rest' : currentSegment.phase === 'cooldown' ? 'Cooldown' : 'Movement'}</Pill>
                <span className="text-base font-medium text-muted">
                  {currentSegment.phase === 'rest'
                    ? `Rest before ${currentSegment.nextExercise?.name ?? 'next movement'}`
                    : `Move ${currentSegment.exerciseIndex + 1} of ${exerciseCount}`}
                </span>
              </div>

              <div className="grid gap-7 px-5 py-7 sm:grid-cols-[0.86fr_1.14fr] sm:gap-10 sm:px-8 sm:py-9">
                <div className="flex flex-col items-center justify-center text-center">
                  <div
                    aria-label={`${formatClock(secondsRemaining(timer.remainingMs))} remaining`}
                    className="grid size-52 place-items-center rounded-full p-[7px] sm:size-60"
                    role="timer"
                    style={{
                      background: `conic-gradient(${currentSegment.phase === 'rest' ? 'var(--color-rest)' : 'var(--color-lime)'} ${currentSegmentProgress}%, var(--color-border) 0)`,
                      filter: `drop-shadow(0 0 24px color-mix(in srgb, ${currentSegment.phase === 'rest' ? 'var(--color-rest)' : 'var(--color-lime)'} 30%, transparent))`,
                    }}
                  >
                    <div className="grid size-full place-items-center rounded-full bg-card">
                      <div>
                        <Clock3 aria-hidden="true" className="mx-auto mb-2 text-lime" size={19} />
                        <span className={`text-7xl font-semibold tabular-nums tracking-tight sm:text-8xl ${currentSegment.phase === 'rest' ? 'text-rest' : 'text-text'}`}>
                          {formatClock(secondsRemaining(timer.remainingMs))}
                        </span>
                        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                          {timer.paused ? 'Paused' : 'Remaining'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lime">
                    {currentSegment.phase === 'rest' ? 'Catch your breath' : currentSegment.phase === 'cooldown' ? 'Finish gently' : 'Current movement'}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold leading-tight text-text sm:text-3xl">
                    {currentSegment.phase === 'rest' ? 'Rest and reset' : currentSegment.exercise.name}
                  </h2>
                  {currentSegment.phase === 'rest' ? (
                    <p className="mt-4 text-lg leading-7 text-muted">Take a comfortable breath. Next up: <span className="font-medium text-text">{currentSegment.nextExercise?.name ?? 'cooldown'}</span>.</p>
                  ) : (
                    <ol className="mt-4 space-y-2.5 text-lg leading-7 text-text/90">
                      {currentSegment.exercise.instructions.map((instruction, index) => (
                        <li className="flex gap-3" key={`${currentSegment.exercise.id}-${index}`}>
                          <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-lime/70" />
                          <span>{instruction}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <Button onClick={openQuitConfirmation} variant="ghost">Quit workout</Button>
                <div className="flex gap-2 sm:gap-3">
                  <Button className="flex-1 px-4 sm:flex-none" onClick={next} variant="secondary">
                    <SkipForward aria-hidden="true" size={15} /> Next
                  </Button>
                  <Button className="flex-1 px-4 sm:flex-none" onClick={timer.paused ? resume : pause}>
                    {timer.paused ? <CirclePlay aria-hidden="true" size={16} /> : <CirclePause aria-hidden="true" size={16} />}
                    {timer.paused ? 'Resume' : 'Pause'}
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="mt-4 flex items-start gap-3 border-warn/30 bg-warn/[0.06] p-4">
              <span aria-hidden="true" className="mt-0.5 text-warn">!</span>
              <p className="text-lg leading-7 text-text/90">Stop if you feel pain. Move only within a comfortable range; this routine is for general activity, not medical advice.</p>
            </Card>
          </>
        )}
      </section>

      {quitConfirmation && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 px-5 py-8 backdrop-blur-sm">
          <Card aria-describedby="quit-description" aria-labelledby="quit-title" aria-modal="true" className="w-full max-w-md p-6 sm:p-7" role="alertdialog">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lime">Workout paused</p>
            <h2 className="mt-2 text-xl font-semibold text-text" id="quit-title">Quit this workout?</h2>
            <p className="mt-2 text-lg leading-7 text-muted" id="quit-description">Your current session will end and you’ll return to the workout plan.</p>
            <div className="mt-6 flex justify-end gap-2">
              <Button onClick={cancelQuit} variant="secondary">Return to workout</Button>
              <Button onClick={onQuit} variant="ghost">Quit</Button>
            </div>
          </Card>
        </div>
      )}
    </main>
  )
}
