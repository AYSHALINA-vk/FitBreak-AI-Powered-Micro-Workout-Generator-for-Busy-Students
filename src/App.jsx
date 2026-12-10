import { useRef, useState } from 'react'
import { DEFAULT_PREFERENCES } from './data/preferences.js'
import {
  fallbackMessage,
  generateGeminiWorkout,
  generateLocalFallback,
} from './lib/geminiWorkout.js'
import LandingScreen from './screens/LandingScreen.jsx'
import PersonalisationScreen from './screens/PersonalisationScreen.jsx'
import ActiveWorkoutScreen from './screens/ActiveWorkoutScreen.jsx'
import WorkoutScreen from './screens/WorkoutScreen.jsx'

export default function App() {
  const [screen, setScreen] = useState('landing')
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES)
  const [workout, setWorkout] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationNotice, setGenerationNotice] = useState('')
  const generationInFlight = useRef(false)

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
    return <LandingScreen onStart={() => setScreen('personalisation')} />
  }

  if (screen === 'personalisation') {
    return (
      <PersonalisationScreen
        onBack={() => setScreen('landing')}
        onGenerate={handleGenerate}
        isGenerating={isGenerating}
        generationError={screen === 'personalisation' ? generationNotice : ''}
        onPreferencesChange={setPreferences}
        preferences={preferences}
      />
    )
  }

  if (screen === 'activeWorkout') {
    return <ActiveWorkoutScreen onQuit={() => setScreen('workout')} workout={workout} />
  }

  return (
    <WorkoutScreen
      onBack={() => setScreen('personalisation')}
      generationNotice={generationNotice}
      onStart={() => setScreen('activeWorkout')}
      workout={workout}
    />
  )
}
