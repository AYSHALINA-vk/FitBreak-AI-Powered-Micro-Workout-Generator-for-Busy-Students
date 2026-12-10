import { ArrowLeft } from 'lucide-react'
import Button from '../components/Button.jsx'
import ExerciseCard from '../components/ExerciseCard.jsx'
import { exerciseDatabase } from '../data/exercises.js'
import { getEligibleExercises } from '../lib/generateWorkout.js'

export default function Exercises({ doneToday = [], onBack, onSelect, preferences }) {
  const completedIds = new Set(doneToday)
  const exercises = preferences ? getEligibleExercises(preferences) : exerciseDatabase

  return (
    <main className="min-h-svh bg-bg px-5 pb-28 sm:px-8 sm:pb-14">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between py-6">
        <span className="text-lg font-bold tracking-tight text-text">Gesture<span className="text-lime">Fit</span></span>
        {onBack && <Button className="px-4" onClick={onBack} variant="ghost"><ArrowLeft aria-hidden="true" size={17} /> Back</Button>}
      </header>

      <section className="mx-auto max-w-5xl pt-5 sm:pt-9">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">Move at your pace</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-text sm:text-5xl">Choose an exercise</h1>
        <p className="mt-4 max-w-2xl text-lg leading-7 text-muted">
          Explore clear, low-impact movements. Choose one to see its instructions and sign-language video status.
        </p>

        {exercises.length > 0 ? <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {exercises.map((exercise) => (
            <ExerciseCard
              doneToday={completedIds.has(exercise.id)}
              exercise={exercise}
              key={exercise.id}
              onSelect={onSelect}
            />
          ))}
        </div> : (
          <div className="mt-8 rounded-3xl border border-border bg-card px-6 py-10 text-center">
            <p className="text-lg font-semibold text-text">No exercises match these preferences.</p>
            <p className="mt-2 text-lg text-muted">Adjust your workout settings to see available movements.</p>
          </div>
        )}
      </section>
    </main>
  )
}
