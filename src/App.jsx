import { useCallback, useEffect, useRef, useState } from 'react'
import MobileTabBar from './components/MobileTabBar.jsx'
import Exercises from './pages/Exercises.jsx'
import ExerciseDetail from './pages/ExerciseDetail.jsx'
import { getEligibleCooldowns } from './lib/generateWorkout.js'
import { DEFAULT_PREFERENCES } from './data/preferences.js'
import { generateRoutine } from './lib/generateRoutine.js'
import {
  createCompletedWorkoutRecord,
  getCompletedExerciseIdsToday,
  loadWorkoutHistory,
  saveCompletedWorkout,
} from './lib/progressStorage.js'
import Home from './pages/Home.jsx'
import PersonalisationScreen from './screens/PersonalisationScreen.jsx'
import ActiveWorkoutScreen from './screens/ActiveWorkoutScreen.jsx'
import DashboardScreen from './screens/DashboardScreen.jsx'
import WorkoutScreen from './screens/WorkoutScreen.jsx'
import WorkoutSummaryScreen from './screens/WorkoutSummaryScreen.jsx'

function createSessionId() {
  return globalThis.crypto?.randomUUID?.()
    ?? `fitbreak-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export default function App() {
  const [screen, setScreen] = useState('landing')
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES)
  const [workout, setWorkout] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationNotice, setGenerationNotice] = useState('')
  const [progress, setProgress] = useState(loadWorkoutHistory)
  const [completedRecord, setCompletedRecord] = useState(null)
  const [selectedExercise, setSelectedExercise] = useState(null)
  const [sessionId, setSessionId] = useState('')
  const generationInFlight = useRef(false)
  const workoutOrigin = useRef('workout')
  const pageContentRef = useRef(null)
  const previousScreenRef = useRef(screen)

  useEffect(() => {
    if (previousScreenRef.current === screen) return undefined
    previousScreenRef.current = screen

    const frameId = window.requestAnimationFrame(() => {
      const heading = pageContentRef.current?.querySelector('h1, [data-page-heading]')
      if (!heading) return
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1')
      heading.focus({ preventScroll: true })
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [screen])

  const navigateHome = () => setScreen('landing')
  const navigateExercises = () => setScreen('exercises')
  const navigateProgress = () => setScreen('dashboard')
  const renderPage = (content) => (
    <div className="route-transition animate-fade-up" key={screen} ref={pageContentRef}>
      {content}
    </div>
  )
  const withTabs = (content, activeTab) => (
    <>
      {renderPage(content)}
      {screen !== 'activeWorkout' && screen !== 'landing' && (
        <MobileTabBar
          active={activeTab}
          onHome={navigateHome}
          onExercises={navigateExercises}
          onProgress={navigateProgress}
        />
      )}
    </>
  )

  const handleWorkoutComplete = useCallback(() => {
    if (!workout || !sessionId) return

    const record = createCompletedWorkoutRecord(workout, sessionId)
    const saved = saveCompletedWorkout(record)
    setProgress((current) => ({
      history: saved.history,
      warning: saved.warning || current.warning,
    }))
    setCompletedRecord(saved.history.find((item) => item.sessionId === sessionId) ?? record)
    setScreen('summary')
  }, [sessionId, workout])

  const handleStartWorkout = () => {
    workoutOrigin.current = 'workout'
    setSessionId(createSessionId())
    setScreen('activeWorkout')
  }

  const handleStartExercise = (exercise) => {
    const cooldown = getEligibleCooldowns(preferences)[0]
    if (!cooldown) return

    const durationSeconds = exercise.durationSeconds
    const cooldownSeconds = 20
    const movement = (setIndex) => ({
      id: `${exercise.id}-set-${setIndex + 1}`,
      setNumber: setIndex + 1,
      setCount: exercise.sets,
      name: exercise.name,
      kind: 'exercise',
      durationSeconds,
      instructions: exercise.instructions,
      restSeconds: setIndex === 0 ? 15 : 0,
      equipmentLabel: exercise.requiresEquipment ? exercise.equipmentLabel : null,
      equipment: [...(exercise.equipment ?? [])],
      safetyTip: exercise.safetyTip ?? null,
      intervalStyle: exercise.intervalStyle ?? false,
    })
    const cooldownExercise = {
      id: `${cooldown.id}-exercise-detail`,
      name: cooldown.name,
      kind: 'cooldown',
      durationSeconds: cooldownSeconds,
      instructions: cooldown.instructions,
      restSeconds: 0,
      equipmentLabel: null,
      equipment: [],
    }
    const exercises = [movement(0), movement(1), cooldownExercise]
    const restSeconds = 15
    const activeSeconds = exercises.reduce((sum, item) => sum + item.durationSeconds, 0)

    setWorkout({
      title: exercise.name,
      totalSeconds: activeSeconds + restSeconds,
      activeSeconds,
      restSeconds,
      safetyNote: 'Move at a comfortable pace and stop if anything hurts.',
      preferences: { ...preferences },
      exercises,
      exerciseIds: [exercise.id],
      source: 'local',
    })
    workoutOrigin.current = 'exerciseDetail'
    setSessionId(createSessionId())
    setScreen('activeWorkout')
  }

  const handleGenerate = async () => {
    if (generationInFlight.current) return

    generationInFlight.current = true
    setIsGenerating(true)
    setGenerationNotice('')

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 600))
      const selectedTools = preferences.equipmentAvailability === 'Available'
        ? (preferences.equipment.length > 0 ? preferences.equipment : ['Chair', 'Desk'])
        : []
      const nextWorkout = generateRoutine({
        time: preferences.time,
        goal: preferences.goal,
        location: preferences.environment,
        experience: preferences.level,
        equipment: selectedTools,
        equipmentAvailability: preferences.equipmentAvailability,
        intensity: preferences.intensity,
      })
      setWorkout(nextWorkout)
      const defaultToolsNote = preferences.equipmentAvailability === 'Available' && preferences.equipment.length === 0
        ? "No tools picked, so we'll use a stable chair or desk."
        : ''
      setGenerationNotice([defaultToolsNote, nextWorkout.note].filter(Boolean).join(' '))
      setScreen('workout')
    } catch (error) {
      setGenerationNotice(error instanceof Error
        ? error.message
        : 'The local exercise library could not create this workout. Please review your preferences and try again.')
    } finally {
      generationInFlight.current = false
      setIsGenerating(false)
    }
  }

  if (screen === 'landing') {
    return withTabs(
      <Home
        onProgress={navigateProgress}
        onStart={() => setScreen('personalisation')}
      />,
      'home',
    )
  }

  if (screen === 'personalisation') {
    return withTabs(
      <PersonalisationScreen
        onBack={() => setScreen('landing')}
        onGenerate={handleGenerate}
        isGenerating={isGenerating}
        generationError={screen === 'personalisation' ? generationNotice : ''}
        onPreferencesChange={setPreferences}
        preferences={preferences}
      />,
      'exercises',
    )
  }

  if (screen === 'exercises') {
    return withTabs(
      <Exercises
        doneToday={getCompletedExerciseIdsToday(progress.history)}
        onSelect={(exercise) => {
          setSelectedExercise(exercise)
          setScreen('exerciseDetail')
        }}
        preferences={preferences}
      />,
      'exercises',
    )
  }

  if (screen === 'exerciseDetail') {
    return withTabs(
      <ExerciseDetail
        exercise={selectedExercise}
        onBack={() => setScreen('exercises')}
        onStart={handleStartExercise}
      />,
      'exercises',
    )
  }

  if (screen === 'activeWorkout') {
    return (
      renderPage(
        <ActiveWorkoutScreen
          onComplete={handleWorkoutComplete}
          onQuit={() => setScreen(workoutOrigin.current)}
          workout={workout}
        />,
      )
    )
  }

  if (screen === 'summary' && completedRecord) {
    return withTabs(
      <WorkoutSummaryScreen
        onMarkDone={() => setScreen('dashboard')}
        onBackToExercises={navigateExercises}
        record={completedRecord}
        history={progress.history}
        storageWarning={progress.warning}
      />,
      'progress',
    )
  }

  if (screen === 'dashboard') {
    return withTabs(
      <DashboardScreen
        history={progress.history}
        onNewWorkout={() => setScreen('landing')}
        storageWarning={progress.warning}
      />,
      'progress',
    )
  }

  return withTabs(
    <WorkoutScreen
      onBack={() => setScreen('personalisation')}
      generationNotice={generationNotice}
      onStart={handleStartWorkout}
      workout={workout}
    />,
    'exercises',
  )
}
