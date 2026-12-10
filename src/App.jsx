import { useState } from 'react'
import LandingScreen from './screens/LandingScreen.jsx'
import PersonalisationScreen from './screens/PersonalisationScreen.jsx'

export default function App() {
  const [screen, setScreen] = useState('landing')

  return screen === 'landing' ? (
    <LandingScreen onStart={() => setScreen('personalisation')} />
  ) : (
    <PersonalisationScreen onBack={() => setScreen('landing')} />
  )
}
