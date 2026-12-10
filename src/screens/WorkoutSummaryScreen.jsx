import { ArrowRight, Check, Clock3, Footprints, Sparkles } from 'lucide-react'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'

const formatMinutes = (seconds) => `${(seconds / 60).toFixed(seconds % 60 === 0 ? 0 : 1)} min`
const formatDuration = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

export default function WorkoutSummaryScreen({ onDashboard, onNewWorkout, record, storageWarning }) {
  return (
    <main className="min-h-svh bg-canvas px-5 pb-12 sm:px-8">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between py-6">
        <span className="text-lg font-bold tracking-tight text-copy">Fit<span className="text-accent">Break</span></span>
        <Button className="min-h-10 px-4 text-xs" onClick={onDashboard} variant="ghost">Progress</Button>
      </header>

      <section className="mx-auto max-w-3xl pt-6 sm:pt-12">
        <Card className="overflow-hidden">
          <div className="bg-[radial-gradient(ellipse_at_50%_0%,rgba(198,255,61,0.13),transparent_60%)] px-6 py-10 text-center sm:px-12 sm:py-14">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-accent text-canvas shadow-[0_0_32px_rgba(198,255,61,0.22)]">
              <Check aria-hidden="true" size={26} strokeWidth={2.7} />
            </span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-accent">Workout complete</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-copy sm:text-4xl">Small break, well spent.</h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-muted">
              You completed your {record.goal.toLowerCase()} break. This session has been added to your progress.
            </p>

            <div className="mx-auto mt-8 grid max-w-md grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-canvas/50 py-4">
              <div className="px-2">
                <Clock3 aria-hidden="true" className="mx-auto text-accent" size={17} />
                <p className="mt-2 text-lg font-semibold tabular-nums text-copy">{formatDuration(record.totalSeconds)}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-muted">Total</p>
              </div>
              <div className="px-2">
                <Footprints aria-hidden="true" className="mx-auto text-accent" size={17} />
                <p className="mt-2 text-lg font-semibold tabular-nums text-copy">{record.exerciseCount}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-muted">Movements</p>
              </div>
              <div className="px-2">
                <Sparkles aria-hidden="true" className="mx-auto text-accent" size={17} />
                <p className="mt-2 text-lg font-semibold tabular-nums text-copy">{formatMinutes(record.activeSeconds)}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-muted">Active</p>
              </div>
            </div>
          </div>
          {storageWarning && (
            <p className="border-t border-line px-5 py-3 text-xs leading-5 text-muted" role="status">{storageWarning}</p>
          )}
          <div className="flex flex-col gap-3 border-t border-line p-5 sm:flex-row sm:justify-center sm:p-6">
            <Button onClick={onDashboard}>View your dashboard <ArrowRight aria-hidden="true" size={16} /></Button>
            <Button onClick={onNewWorkout} variant="secondary">Start another break</Button>
          </div>
        </Card>
      </section>
    </main>
  )
}
