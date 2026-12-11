import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import WorkoutTimer from '../components/WorkoutTimer.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import {
  advanceTimerToNow,
  createTimerState,
  createWorkoutTimeline,
  moveToSegment,
} from '../lib/workoutTimeline.js'

const formatClock = (seconds) => {
  const safeSeconds = Math.max(0, seconds)
  return `${String(Math.floor(safeSeconds / 60)).padStart(2, '0')}:${String(safeSeconds % 60).padStart(2, '0')}`
}

const secondsRemaining = (milliseconds) => Math.ceil(Math.max(0, milliseconds) / 1000)

export default function ActiveWorkoutScreen({ onComplete, onQuit, workout }) {
  const timeline = useMemo(() => createWorkoutTimeline(workout), [workout])
  const [timer, setTimer] = useState(() => createTimerState(timeline))
  const [quitConfirmation, setQuitConfirmation] = useState(false)
  const [phaseFlash, setPhaseFlash] = useState(false)
  const prefersReducedMotion = useReducedMotion()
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
  const currentSegmentProgress = currentSegment
    ? Math.min(100, ((currentSegment.durationSeconds * 1000 - timer.remainingMs) / (currentSegment.durationSeconds * 1000)) * 100)
    : 100
  const movementIds = [...new Set(workout.exercises
    .filter((exercise) => exercise.kind !== 'cooldown')
    .map((exercise) => exercise.exerciseId ?? exercise.id))]
  const movementCount = movementIds.length
  const currentExerciseId = currentSegment?.exercise.exerciseId ?? currentSegment?.exercise.id
  const exerciseNumber = currentSegment?.exercise.kind === 'cooldown'
    ? movementCount
    : Math.max(1, movementIds.indexOf(currentExerciseId) + 1)

  useEffect(() => {
    if (!currentSegment) return undefined
    if (prefersReducedMotion) {
      setPhaseFlash(false)
      return undefined
    }

    setPhaseFlash(false)
    const frameId = window.requestAnimationFrame(() => setPhaseFlash(true))
    const timeoutId = window.setTimeout(() => setPhaseFlash(false), 600)
    return () => {
      window.cancelAnimationFrame(frameId)
      window.clearTimeout(timeoutId)
    }
  }, [currentSegment?.phase, prefersReducedMotion, timer.segmentIndex])

  return (
    <>
      {timer.completed ? (
        <main className="min-h-svh bg-bg px-5 py-12 sm:px-8">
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
        </main>
      ) : (
        <WorkoutTimer
          exercise={currentSegment.exercise}
          nextExercise={currentSegment.nextExercise}
          phase={currentSegment.phase}
          exerciseNumber={exerciseNumber}
          exerciseCount={movementCount}
          setNumber={currentSegment.exercise.setNumber ?? 1}
          setCount={currentSegment.exercise.setCount ?? 1}
          remainingLabel={formatClock(secondsRemaining(timer.remainingMs))}
          progress={currentSegmentProgress}
          paused={timer.paused}
          phaseFlash={phaseFlash}
          onQuit={openQuitConfirmation}
          onPause={timer.paused ? resume : pause}
          onSkip={next}
        />
      )}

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
    </>
  )
}
