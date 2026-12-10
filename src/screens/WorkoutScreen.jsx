import { ArrowLeft, Clock3, Dumbbell, HeartPulse, Play, Sparkles } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import Chip from '../components/Chip.jsx'

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return remainingSeconds === 0
    ? `${minutes} min`
    : `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}

function PreferenceChip({ label, value }) {
  return <Chip className="normal-case tracking-normal">{label}: {value}</Chip>
}

function ExerciseCard({ exercise, index }) {
  const isCooldown = exercise.kind === 'cooldown'

  return (
    <Card as="article" className="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className={`grid size-10 shrink-0 place-items-center rounded-2xl ${isCooldown ? 'bg-accent/10 text-accent' : 'bg-white/[0.05] text-copy'}`}>
            {isCooldown ? <HeartPulse aria-hidden="true" size={18} /> : <span className="text-xs font-semibold tabular-nums">{String(index + 1).padStart(2, '0')}</span>}
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
              {isCooldown ? 'Cooldown' : 'Movement'} · {formatTime(exercise.durationSeconds)}
            </p>
            <h3 className="mt-1 text-lg font-semibold leading-snug text-copy">{exercise.name}</h3>
            {exercise.equipmentLabel && (
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs text-accent">
                <Dumbbell aria-hidden="true" size={13} /> Uses {exercise.equipmentLabel}
              </span>
            )}
          </div>
        </div>
      </div>

      <ol className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm leading-6 text-copy/80">
        {exercise.instructions.map((instruction, instructionIndex) => (
          <li className="flex gap-3" key={`${exercise.id}-${instructionIndex}`}>
            <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-accent/70" />
            <span>{instruction}</span>
          </li>
        ))}
      </ol>

      {exercise.restSeconds > 0 && (
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
          <span className="text-muted">Then rest</span>
          <span className="font-semibold tabular-nums text-copy">{exercise.restSeconds} sec</span>
        </div>
      )}
    </Card>
  )
}

export default function WorkoutScreen({ generationNotice, onBack, onStart, workout }) {
  if (!workout) return null

  return (
    <main className="min-h-svh bg-canvas px-5 pb-16 sm:px-8">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between py-6">
        <span className="text-lg font-bold tracking-tight text-copy">
          Fit<span className="text-accent">Break</span>
        </span>
        <div className="flex items-center gap-1 sm:gap-2">
          <Button className="min-h-10 px-3 text-xs sm:px-4" onClick={onBack} variant="ghost">
            <ArrowLeft aria-hidden="true" size={15} /> Edit
          </Button>
          <Button className="min-h-10 px-4 text-xs sm:min-h-11 sm:px-5" onClick={onStart}>
            <Play aria-hidden="true" size={14} fill="currentColor" /> Start workout
          </Button>
        </div>
      </header>

      <section className="mx-auto max-w-5xl pt-5 sm:pt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {workout.source === 'gemini' ? 'Generated with Gemini' : 'Your local workout'}
        </p>
        {generationNotice && (
          <Card as="p" className="mt-4 flex items-start gap-3 border-accent/20 bg-accent/[0.06] p-4 text-sm leading-6 text-copy/90" role="status">
            <Sparkles aria-hidden="true" className="mt-1 shrink-0 text-accent" size={16} />
            <span>{generationNotice}</span>
          </Card>
        )}
        <div className="mt-3 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-4xl font-semibold capitalize tracking-[-0.05em] text-copy sm:text-5xl">{workout.title}</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
              Follow each movement at a comfortable pace. Rest and cooldown are included in your total time.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-accent/20 bg-accent/[0.07] px-4 py-3">
            <Clock3 aria-hidden="true" className="text-accent" size={20} />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Total time</p>
              <p className="text-lg font-semibold tabular-nums text-copy">{formatTime(workout.totalSeconds)}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <PreferenceChip label="Goal" value={workout.preferences.goal} />
          <PreferenceChip label="Space" value={workout.preferences.environment} />
          <PreferenceChip label="Level" value={workout.preferences.level} />
          <PreferenceChip label="Intensity" value={workout.preferences.intensity} />
          <PreferenceChip label="Equipment" value={workout.preferences.equipment} />
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="space-y-3">
            {workout.exercises.map((exercise, index) => (
              <ExerciseCard exercise={exercise} index={index} key={exercise.id} />
            ))}
          </div>

          <aside className="space-y-3 lg:sticky lg:top-6 lg:self-start">
            <Card className="p-5">
              <h2 className="text-sm font-semibold text-copy">Time breakdown</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-3"><dt className="text-muted">Movement + cooldown</dt><dd className="font-medium tabular-nums text-copy">{formatTime(workout.activeSeconds)}</dd></div>
                <div className="flex justify-between gap-3"><dt className="text-muted">Rest intervals</dt><dd className="font-medium tabular-nums text-copy">{formatTime(workout.restSeconds)}</dd></div>
                <div className="flex justify-between gap-3 border-t border-line pt-3"><dt className="font-semibold text-copy">Total</dt><dd className="font-semibold tabular-nums text-accent">{formatTime(workout.totalSeconds)}</dd></div>
              </dl>
            </Card>

            <Card className="flex gap-3 p-5">
              <HeartPulse aria-hidden="true" className="mt-0.5 shrink-0 text-accent" size={18} />
              <div>
                <h2 className="text-sm font-semibold text-copy">Move comfortably</h2>
                <p className="mt-1 text-xs leading-5 text-muted">{workout.safetyNote} This routine is for general activity, not medical advice.</p>
              </div>
            </Card>
          </aside>
        </div>
      </section>
    </main>
  )
}
