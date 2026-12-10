import { useCallback, useRef, useState } from 'react'
import MobileTabBar from './components/MobileTabBar.jsx'
import { DEFAULT_PREFERENCES } from './data/preferences.js'
import {
  createCompletedWorkoutRecord,
  loadWorkoutHistory,
  saveCompletedWorkout,
} from './lib/progressStorage.js'
import {
  fallbackMessage,
  generateGeminiWorkout,
  generateLocalFallback,
} from './lib/geminiWorkout.js'
import LandingScreen from './screens/LandingScreen.jsx'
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
  const [sessionId, setSessionId] = useState('')
  const generationInFlight = useRef(false)

  const navigateHome = () => setScreen('landing')
  const navigateExercises = () => setScreen(workout ? 'workout' : 'personalisation')
  const navigateProgress = () => setScreen('dashboard')
  const withTabs = (content, activeTab) => (
    <>
      {content}
      {screen !== 'activeWorkout' && (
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
    setSessionId(createSessionId())
    setScreen('activeWorkout')
  }

  const handleGenerate = async () => {
    if (generationInFlight.current) return

    generationInFlight.current = true
    setIsGenerating(true)
    setGenerationNotice('')

    try {
      let nextWorkout
      try {
        nextWorkout = await generateGeminiWorkout(preferences)
      } catch (error) {
        nextWorkout = generateLocalFallback(preferences)
        setGenerationNotice(fallbackMessage(error))
      }
      setWorkout(nextWorkout)
      setScreen('workout')
    } catch {
      setGenerationNotice('The local exercise library could not create this workout. Please review your preferences and try again.')
    } finally {
      generationInFlight.current = false
      setIsGenerating(false)
    }
  }

  if (screen === 'landing') {
    return withTabs(
      <LandingScreen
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

  if (screen === 'activeWorkout') {
    return (
      <ActiveWorkoutScreen
        onComplete={handleWorkoutComplete}
        onQuit={() => setScreen('workout')}
        workout={workout}
      />
    )
  }

  if (screen === 'summary' && completedRecord) {
    return withTabs(
      <WorkoutSummaryScreen
        onDashboard={() => setScreen('dashboard')}
        onNewWorkout={() => setScreen('landing')}
        record={completedRecord}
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
