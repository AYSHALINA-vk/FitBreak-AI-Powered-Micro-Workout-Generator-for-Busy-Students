import { useState } from 'react'
import { DEFAULT_PREFERENCES } from './data/preferences.js'
import { generateWorkout } from './lib/generateWorkout.js'
import LandingScreen from './screens/LandingScreen.jsx'
import PersonalisationScreen from './screens/PersonalisationScreen.jsx'
import WorkoutScreen from './screens/WorkoutScreen.jsx'

export default function App() {
  const [screen, setScreen] = useState('landing')
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES)
  const [workout, setWorkout] = useState(null)

  const handleGenerate = () => {
    setWorkout(generateWorkout(preferences))
    setScreen('workout')
  }

  if (screen === 'landing') {
    return <LandingScreen onStart={() => setScreen('personalisation')} />
  }

  if (screen === 'personalisation') {
    return (
      <PersonalisationScreen
        onBack={() => setScreen('landing')}
        onGenerate={handleGenerate}
        onPreferencesChange={setPreferences}
        preferences={preferences}
      />
    )
  }

  return (
    <WorkoutScreen
      onBack={() => setScreen('personalisation')}
      workout={workout}
    />
  )
}
