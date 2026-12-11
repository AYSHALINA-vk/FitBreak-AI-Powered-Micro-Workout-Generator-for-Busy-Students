import { ArrowLeft, Clock3, Dumbbell, HeartPulse, Info, Play } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Pill from '../components/Pill.jsx'
import TiltCard from '../components/TiltCard.jsx'
import useReveal from '../hooks/useReveal.js'

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return remainingSeconds === 0
    ? `${minutes} min`
    : `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}

function PreferenceChip({ label, value }) {
  return <Pill className="normal-case tracking-normal">{label}: {value}</Pill>
}

function getToolsUsed(exercises) {
  return [...new Set(exercises.flatMap((exercise) => exercise.kind === 'cooldown' ? [] : (exercise.equipment ?? [])))]
}

function formatTool(tool) {
  return tool.replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function ExerciseCard({ exercise, index, className = '', style }) {
  const isCooldown = exercise.kind === 'cooldown'
  const reveal = useReveal()

  return (
    <div className={reveal.className} ref={reveal.ref}>
    <TiltCard>
    <Card as="article" className={`p-5 sm:p-6 ${className}`} style={style}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className={`grid size-10 shrink-0 place-items-center rounded-2xl ${isCooldown ? 'bg-lime/10 text-lime' : 'bg-card/70 text-text'}`}>
            {isCooldown ? <HeartPulse aria-hidden="true" size={18} /> : <span className="text-xs font-semibold tabular-nums">{String(index + 1).padStart(2, '0')}</span>}
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
              {isCooldown ? 'Cooldown' : exercise.setCount > 1 ? `Set ${exercise.setNumber} of ${exercise.setCount}` : 'Movement'} · {formatTime(exercise.durationSeconds)}
            </p>
            <h3 className="mt-1 text-lg font-semibold leading-snug text-text">{exercise.name}</h3>
            <span className="mt-2 flex flex-wrap gap-2">
              <Pill className="min-h-9 px-3 text-sm"><Dumbbell aria-hidden="true" size={14} /> {exercise.equipment?.length ? exercise.equipment.map(formatTool).join(' + ') : 'No equipment'}</Pill>
              {exercise.intervalStyle && <Pill className="min-h-9 px-3 text-sm">Intervals</Pill>}
            </span>
          </div>
        </div>
      </div>

      <ol className="mt-5 space-y-2.5 border-t border-border pt-4 text-lg leading-7 text-text/90">
        {exercise.instructions.map((instruction, instructionIndex) => (
          <li className="flex gap-3" key={`${exercise.id}-${instructionIndex}`}>
            <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-lime/70" />
            <span>{instruction}</span>
          </li>
        ))}
      </ol>

      {exercise.safetyTip && <p className="mt-4 rounded-2xl border border-warn/25 bg-warn/5 p-4 text-lg leading-7 text-text"><span className="font-semibold text-warn">Safety tip:</span> {exercise.safetyTip}</p>}

      {exercise.restSeconds > 0 && (
        <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-base">
          <span className="text-muted">Then rest</span>
          <span className="font-semibold tabular-nums text-text">{exercise.restSeconds} sec</span>
        </div>
      )}
    </Card>
    </TiltCard>
    </div>
  )
}

export default function WorkoutScreen({ generationNotice, onBack, onStart, workout }) {
  if (!workout) return null

  return (
    <main className="min-h-svh bg-bg px-5 pb-28 sm:px-8 sm:pb-16">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between py-6">
        <span className="text-lg font-bold tracking-tight text-text">Break<span className="text-lime">Fit</span></span>
        <div className="flex items-center gap-1 sm:gap-2">
          <Button className="min-h-12 px-3 text-xs sm:px-4" onClick={onBack} variant="ghost">
            <ArrowLeft aria-hidden="true" size={15} /> Edit
          </Button>
          <Button className="min-h-12 px-4 text-xs sm:min-h-12 sm:px-5" onClick={onStart}>
            <Play aria-hidden="true" size={14} fill="currentColor" /> Start workout
          </Button>
        </div>
      </header>

      <section className="mx-auto max-w-5xl pt-5 sm:pt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime">
          Your movement plan
        </p>
        {generationNotice && (
          <Card as="p" className="mt-4 flex items-start gap-3 border-lime/20 bg-lime/[0.06] p-4 text-lg leading-7 text-text/90" role="status">
            <Info aria-hidden="true" className="mt-1 shrink-0 text-lime" size={20} />
            <span>{generationNotice}</span>
          </Card>
        )}
        <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-4xl font-semibold capitalize tracking-[-0.05em] text-text sm:text-5xl">{workout.title}</h1>
            <p className="mt-3 max-w-xl text-lg leading-7 text-muted">
              Follow each movement at a comfortable pace. Rest and cooldown are included in your total time.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-lime/20 bg-lime/[0.07] px-4 py-3">
            <Clock3 aria-hidden="true" className="text-lime" size={20} />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Total time</p>
              <p className="text-lg font-semibold tabular-nums text-text">{formatTime(workout.totalSeconds)}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <PreferenceChip label="Goal" value={workout.preferences.goal} />
          <PreferenceChip label="Space" value={workout.preferences.environment} />
          <PreferenceChip label="Intensity" value={workout.preferences.intensity} />
          <span className="text-lg font-semibold text-text">Tools used:</span>
          {getToolsUsed(workout.exercises).length > 0
            ? getToolsUsed(workout.exercises).map((tool) => <Pill key={tool}>{formatTool(tool)}</Pill>)
            : <Pill>No equipment</Pill>}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="space-y-3">
            {workout.exercises.map((exercise, index) => (
              <ExerciseCard
                className="animate-fade-up animate-stagger"
                exercise={exercise}
                index={index}
                key={exercise.id}
                style={{ '--stagger': index }}
              />
            ))}
          </div>

          <aside className="space-y-3 lg:sticky lg:top-6 lg:self-start">
            <Card className="p-5">
          <h2 className="text-lg font-semibold text-text">Time breakdown</h2>
              <dl className="mt-4 space-y-3 text-lg">
                <div className="flex justify-between gap-3"><dt className="text-muted">Movement + cooldown</dt><dd className="font-medium tabular-nums text-text">{formatTime(workout.activeSeconds)}</dd></div>
                <div className="flex justify-between gap-3"><dt className="text-muted">Rest intervals</dt><dd className="font-medium tabular-nums text-text">{formatTime(workout.restSeconds)}</dd></div>
                <div className="flex justify-between gap-3 border-t border-border pt-3"><dt className="font-semibold text-text">Total</dt><dd className="font-semibold tabular-nums text-lime">{formatTime(workout.totalSeconds)}</dd></div>
              </dl>
            </Card>

            <Card className="flex gap-3 p-5">
              <HeartPulse aria-hidden="true" className="mt-0.5 shrink-0 text-lime" size={18} />
              <div>
                <h2 className="text-lg font-semibold text-text">Move comfortably</h2>
                <p className="mt-1 text-lg leading-7 text-muted">{workout.safetyNote} This routine is for general activity, not medical advice.</p>
              </div>
            </Card>
          </aside>
        </div>
      </section>
    </main>
  )
}
